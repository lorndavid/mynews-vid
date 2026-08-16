import { SiteSetting, DEFAULT_SETTINGS } from "../../models/site-setting";
import type { AuthRequest } from "../../middleware/auth";
import { cacheDel, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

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
  await cacheDel(cacheKeys.settings);
  return { ok: true, updated: Object.keys(updates) };
}
