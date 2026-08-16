import crypto from "node:crypto";
import type { Request } from "express";
import sharp from "sharp";
import { Types } from "mongoose";
import { env } from "../../config/env";
import { minio } from "../../config/db";
import { Media, type MediaDoc } from "../../models/media";
import { Article } from "../../models/article";
import { Advertisement } from "../../models/advertisement";
import { ConflictError, NotFoundError, StorageError, ValidationError } from "../../utils/errors";
import { parsePage } from "../../utils/api";
import { mediaUrl, mediaToImage } from "../../utils/dto";
import { cacheDelPattern } from "../../utils/cache";
import { audit } from "../../models/audit-log";

export const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif", "video/mp4"]);

export interface UploadResult {
  id: string;
  url: string;
  width: number;
  height: number;
  mimeType: string;
  size: number;
  objectKey: string;
  variants: string[];
}

function extForMime(mime: string): string {
  if (mime === "image/png") return "png";
  if (mime === "image/webp") return "webp";
  if (mime === "image/avif") return "avif";
  if (mime === "image/gif") return "gif";
  if (mime === "video/mp4") return "mp4";
  return "jpg";
}

function objectKeyFor(mime: string, folder: string): string {
  const rand = crypto.randomBytes(8).toString("hex");
  return `${folder}/${new Date().toISOString().slice(0, 7)}/${rand}.${extForMime(mime)}`;
}

/** Upload an image buffer to MinIO, generating WebP variants. */
export async function uploadImage(buffer: Buffer, mime: string, folder: string, metadata: { alt?: { en?: string; km?: string }; caption?: { en?: string; km?: string }; credit?: { en?: string; km?: string } }, userId?: string): Promise<MediaDoc> {
  if (!ALLOWED_MIME.has(mime)) throw new ValidationError(`Unsupported file type: ${mime}`);
  if (buffer.length > env.MAX_UPLOAD_MB * 1024 * 1024) throw new ValidationError(`File exceeds ${env.MAX_UPLOAD_MB}MB limit`);

  const isImage = mime.startsWith("image/");
  const key = objectKeyFor(mime, folder);
  const put = async (objectKey: string, data: Buffer, contentType: string) => {
    await minio.putObject(env.MINIO_BUCKET, objectKey, data, data.length, { "Content-Type": contentType });
  };

  let width = 0;
  let height = 0;
  let variants: MediaDoc["variants"] = {};

  if (isImage && mime !== "image/gif") {
    const original = sharp(buffer);
    const meta = await original.metadata();
    width = meta.width ?? 0;
    height = meta.height ?? 0;

    const originalBuffer = await original.webp({ quality: 82 }).toBuffer();
    await put(key, originalBuffer, "image/webp");
    variants.original = { objectKey: key, url: mediaUrl(key), width, height, size: originalBuffer.length };

    const largeKey = key.replace(/\.\w+$/, "-large.webp");
    const large = await sharp(buffer).resize(1600, 1600, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
    await put(largeKey, large, "image/webp");
    variants.large = { objectKey: largeKey, url: mediaUrl(largeKey), width: Math.min(width, 1600), height: Math.min(height, 1600), size: large.length };

    const mediumKey = key.replace(/\.\w+$/, "-medium.webp");
    const medium = await sharp(buffer).resize(900, 900, { fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
    await put(mediumKey, medium, "image/webp");
    variants.medium = { objectKey: mediumKey, url: mediaUrl(mediumKey), width: Math.min(width, 900), height: Math.min(height, 900), size: medium.length };

    const thumbKey = key.replace(/\.\w+$/, "-thumb.webp");
    const thumb = await sharp(buffer).resize(320, 320, { fit: "cover" }).webp({ quality: 72 }).toBuffer();
    await put(thumbKey, thumb, "image/webp");
    variants.thumbnail = { objectKey: thumbKey, url: mediaUrl(thumbKey), width: 320, height: 320, size: thumb.length };
  } else {
    await put(key, buffer, mime);
    variants.original = { objectKey: key, url: mediaUrl(key), width, height, size: buffer.length };
  }

  const ratio: "16:9" | "4:3" | "1:1" =
    width === 0 ? "16:9" : Math.abs(width / height - 16 / 9) < 0.05 ? "16:9" : Math.abs(width / height - 4 / 3) < 0.05 ? "4:3" : "1:1";

  const doc = await Media.create({
    alt: metadata.alt ? { en: metadata.alt.en ?? "", km: metadata.alt.km ?? "" } : { en: "", km: "" },
    caption: metadata.caption ? { en: metadata.caption.en ?? "", km: metadata.caption.km ?? "" } : { en: "", km: "" },
    credit: metadata.credit ? { en: metadata.credit.en ?? "", km: metadata.credit.km ?? "" } : { en: "", km: "" },
    mimeType: isImage && mime !== "image/gif" ? "image/webp" : mime,
    size: buffer.length,
    width,
    height,
    aspectRatio: ratio,
    bucket: env.MINIO_BUCKET,
    objectKey: key,
    url: mediaUrl(key),
    variants,
    seed: crypto.createHash("sha256").update(key).digest("hex").slice(0, 16),
    createdBy: userId ? new Types.ObjectId(userId) : undefined,
  });
  return doc;
}

export async function listMedia(query: Record<string, unknown>) {
  const { page, pageSize, skip, limit } = parsePage(query);
  const filter: Record<string, unknown> = { deletedAt: null };
  if (query.type === "image") filter.mimeType = { $regex: "^image" };
  if (query.type === "video") filter.mimeType = { $regex: "^video" };
  if (query.q) {
    const rx = { $regex: String(query.q), $options: "i" };
    filter.$or = [{ "alt.en": rx }, { "alt.km": rx }, { objectKey: rx }];
  }
  const [total, docs] = await Promise.all([
    Media.countDocuments(filter),
    Media.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
  ]);
  return { items: docs.map(serialize), total, page, pageSize };
}

export async function getMedia(id: string) {
  const doc = await Media.findById(id).lean();
  if (!doc || doc.deletedAt) throw new NotFoundError("Media");
  return serialize(doc);
}

/** Count references across articles + ads (usage safety for deletion). */
export async function mediaUsage(id: string) {
  const [articles, ads] = await Promise.all([
    Article.countDocuments({
      deletedAt: null,
      $or: [{ featuredImage: id }, { gallery: id }, { "video.thumbnailId": id }, { "social.imageId": id }],
    }),
    Advertisement.countDocuments({ deletedAt: null, $or: [{ imageId: id }, { mobileImageId: id }, { desktopImageId: id }] }),
  ]);
  return { articles, advertisements: ads, total: articles + ads };
}

export async function updateMedia(id: string, input: { alt?: { en?: string; km?: string }; caption?: { en?: string; km?: string }; credit?: { en?: string; km?: string } }, req: Request) {
  const doc = await Media.findById(id);
  if (!doc || doc.deletedAt) throw new NotFoundError("Media");
  if (input.alt) doc.alt = { en: input.alt.en ?? "", km: input.alt.km ?? "" };
  if (input.caption) doc.caption = { en: input.caption.en ?? "", km: input.caption.km ?? "" };
  if (input.credit) doc.credit = { en: input.credit.en ?? "", km: input.credit.km ?? "" };
  await doc.save();
  await audit(req, "update", "media", id);
  return serialize(doc);
}

export async function deleteMedia(id: string, req: Request) {
  const doc = await Media.findById(id);
  if (!doc || doc.deletedAt) throw new NotFoundError("Media");
  const usage = await mediaUsage(id);
  if (usage.total > 0) {
    throw new ConflictError(`Media is used by ${usage.articles} article(s) and ${usage.advertisements} advertisement(s). Remove those references first.`, usage);
  }
  doc.deletedAt = new Date();
  await doc.save();
  await audit(req, "delete", "media", id);
  await cacheDelPattern("article:*");
  return { ok: true };
}

function serialize(doc: MediaDoc) {
  return {
    id: String(doc._id),
    alt: doc.alt,
    caption: doc.caption,
    credit: doc.credit,
    mimeType: doc.mimeType,
    size: doc.size,
    width: doc.width,
    height: doc.height,
    aspectRatio: doc.aspectRatio,
    bucket: doc.bucket,
    objectKey: doc.objectKey,
    url: doc.url,
    variants: doc.variants,
    image: mediaToImage(doc),
    createdAt: doc.createdAt.toISOString(),
  };
}
