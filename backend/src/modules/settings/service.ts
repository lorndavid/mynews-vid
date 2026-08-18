import crypto from "node:crypto";
import sharp from "sharp";
import { Types } from "mongoose";
import { SiteSetting, DEFAULT_SETTINGS } from "../../models/site-setting";
import { Media } from "../../models/media";
import type { AuthRequest } from "../../middleware/auth";
import { env } from "../../config/env";
import { minio } from "../../config/db";
import { cacheDel, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";
import { ValidationError } from "../../utils/errors";
import { mediaUrl } from "../../utils/dto";

/** Read one setting, merging stored docs over the seeded defaults. */
async function getSetting<T>(key: string): Promise<T> {
  const fallback = DEFAULT_SETTINGS[key]?.value as T;
  const doc = await SiteSetting.findOne({ key }).lean();
  return (doc?.value as T | undefined) ?? fallback;
}

/** Public settings (safe subset — no secrets). */
export async function publicSettings() {
  const cached = await cacheGet<Record<string, unknown>>(cacheKeys.settings);
  if (cached) return cached;
  const docs = await SiteSetting.find().lean();
  const all = { ...Object.fromEntries(Object.entries(DEFAULT_SETTINGS).map(([k, v]) => [k, v.value])), ...Object.fromEntries(docs.map((d) => [d.key, d.value])) };
  const safe = ["site.name", "site.description", "site.tagline", "site.logoText", "site.timezone", "site.defaultLocale", "social.", "contact.email", "features.", "newsletter.enabled", "ads.enabled"].flatMap(
    (prefix) => Object.entries(all).filter(([k]) => k.startsWith(prefix)),
  );
  const result = Object.fromEntries(safe);
  await cacheSet(cacheKeys.settings, result, 600);
  return result;
}

export async function allSettings() {
  const docs = await SiteSetting.find().sort({ group: 1, key: 1 }).lean();
  return docs.map((d) => ({ key: d.key, value: d.value, group: d.group }));
}

export async function updateSettings(updates: Record<string, unknown>, req: AuthRequest) {
  const ops = Object.entries(updates).map(([key, value]) => ({
    updateOne: { filter: { key }, update: { $set: { value, group: key.split(".")[0], updatedBy: req.user?._id } }, upsert: true },
  }));
  await SiteSetting.bulkWrite(ops);
  await audit(req, "update", "settings", undefined, { keys: Object.keys(updates) });
  await cacheDel(cacheKeys.settings, cacheKeys.siteConfig);
  // Theme / language / ticker changes can affect cached public payloads.
  await cacheDel(cacheKeys.homepage, cacheKeys.ticker);
  return { ok: true, updated: Object.keys(updates) };
}

/* ── Public site configuration (branding + theme + language + ticker) ── */

export interface LogoInfo {
  url: string;
  mediaId?: string | null;
  width?: number;
  height?: number;
  mimeType?: string;
  size?: number;
}

export async function siteConfig() {
  const cached = await cacheGet<Record<string, unknown>>(cacheKeys.siteConfig);
  if (cached) return cached;

  const [logo, darkLogo, favicon, logoText, preset, primaryColor, secondaryColor, backgroundColor, surfaceColor, textColor, mutedColor, borderColor, defaultLanguage, supportedLanguages, showLanguageSwitcher, tickerEnabled, tickerSpeed, tickerDirection, tickerPauseOnHover, tickerPauseOnFocus, tickerLabel] =
    await Promise.all([
      getSetting<LogoInfo | null>("branding.logo"),
      getSetting<LogoInfo | null>("branding.darkLogo"),
      getSetting<LogoInfo | null>("branding.favicon"),
      getSetting<string>("site.logoText"),
      getSetting<string>("theme.preset"),
      getSetting<string>("theme.primaryColor"),
      getSetting<string>("theme.secondaryColor"),
      getSetting<string>("theme.backgroundColor"),
      getSetting<string>("theme.surfaceColor"),
      getSetting<string>("theme.textColor"),
      getSetting<string>("theme.mutedColor"),
      getSetting<string>("theme.borderColor"),
      getSetting<string>("language.defaultLanguage"),
      getSetting<string[]>("language.supportedLanguages"),
      getSetting<boolean>("language.showLanguageSwitcher"),
      getSetting<boolean>("ticker.enabled"),
      getSetting<number>("ticker.speed"),
      getSetting<string>("ticker.direction"),
      getSetting<boolean>("ticker.pauseOnHover"),
      getSetting<boolean>("ticker.pauseOnFocus"),
      getSetting<{ en: string; km: string }>("ticker.label"),
    ]);

  const result = {
    branding: {
      logo: logo ?? null,
      darkLogo: darkLogo ?? null,
      faviconUrl: favicon?.url ?? null,
      logoText: logoText ?? "SOVANN",
    },
    theme: {
      preset: preset ?? "editorial",
      primaryColor: primaryColor ?? "#a8441d",
      secondaryColor: secondaryColor ?? "#a8441d",
      backgroundColor: backgroundColor ?? "#faf8f4",
      surfaceColor: surfaceColor ?? "#ffffff",
      textColor: textColor ?? "#1d1a16",
      mutedColor: mutedColor ?? "#78715f",
      borderColor: borderColor ?? "#e8e3d9",
    },
    language: {
      defaultLanguage: defaultLanguage ?? "km",
      supportedLanguages: Array.isArray(supportedLanguages) && supportedLanguages.length > 0 ? supportedLanguages : ["km", "en"],
      showLanguageSwitcher: showLanguageSwitcher ?? true,
    },
    ticker: {
      enabled: tickerEnabled ?? false,
      speed: tickerSpeed ?? 40,
      direction: tickerDirection === "right" ? "right" : "left",
      pauseOnHover: tickerPauseOnHover ?? true,
      pauseOnFocus: tickerPauseOnFocus ?? true,
      label: tickerLabel ?? { en: "LIVE", km: "ផ្សាយផ្ទាល់" },
    },
  };
  await cacheSet(cacheKeys.siteConfig, result, 300);
  return result;
}

/* ── Logo upload / removal (MinIO + media record + setting reference) ── */

export type LogoVariant = "logo" | "darkLogo" | "favicon";
export const LOGO_MIME = new Set(["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/vnd.microsoft.icon"]);
const LOGO_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

function logoExt(mime: string): string {
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  if (mime === "image/jpeg") return "jpg";
  if (mime === "image/x-icon" || mime === "image/vnd.microsoft.icon") return "ico";
  return "png";
}

export async function uploadLogo(variant: LogoVariant, file: Express.Multer.File, req: AuthRequest): Promise<LogoInfo> {
  if (!LOGO_MIME.has(file.mimetype)) throw new ValidationError(`Unsupported logo file type: ${file.mimetype}. Use PNG, JPEG or WebP.`);
  if (file.size > LOGO_MAX_BYTES) throw new ValidationError("Logo exceeds the 5MB limit");

  const rand = crypto.randomBytes(6).toString("hex");
  const key = `branding/${variant}-${Date.now()}-${rand}.${logoExt(file.mimetype)}`;
  await minio.putObject(env.MINIO_BUCKET, key, file.buffer, file.buffer.length, { "Content-Type": file.mimetype });

  let width = 0;
  let height = 0;
  try {
    const meta = await sharp(file.buffer).metadata();
    width = meta.width ?? 0;
    height = meta.height ?? 0;
  } catch {
    /* non-raster (e.g. .ico) — dimensions optional */
  }

  const doc = await Media.create({
    alt: { en: `${variant} logo`, km: `រូបសញ្ញា ${variant}` },
    caption: { en: "", km: "" },
    credit: { en: "", km: "" },
    mimeType: file.mimetype,
    size: file.size,
    width,
    height,
    aspectRatio: "1:1",
    bucket: env.MINIO_BUCKET,
    objectKey: key,
    url: mediaUrl(key),
    variants: { original: { objectKey: key, url: mediaUrl(key), width, height, size: file.size } },
    seed: crypto.createHash("sha256").update(key).digest("hex").slice(0, 16),
    createdBy: req.user?._id ? new Types.ObjectId(String(req.user._id)) : undefined,
  });

  const info: LogoInfo = { url: mediaUrl(key), mediaId: String(doc._id), width, height, mimeType: file.mimetype, size: file.size };
  await SiteSetting.updateOne({ key: `branding.${variant}` }, { $set: { value: info, group: "branding", updatedBy: req.user?._id } }, { upsert: true });
  await audit(req, "update", "settings", undefined, { action: "logo", variant });
  await cacheDel(cacheKeys.settings, cacheKeys.siteConfig, cacheKeys.homepage);
  return info;
}

export async function removeLogo(variant: LogoVariant, req: AuthRequest) {
  await SiteSetting.updateOne({ key: `branding.${variant}` }, { $set: { value: null, group: "branding", updatedBy: req.user?._id } }, { upsert: true });
  await audit(req, "update", "settings", undefined, { action: "remove-logo", variant });
  await cacheDel(cacheKeys.settings, cacheKeys.siteConfig, cacheKeys.homepage);
  return { ok: true };
}
