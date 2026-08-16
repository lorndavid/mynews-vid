import type { Request } from "express";
import { Tag } from "../../models/tag";
import { Article } from "../../models/article";
import { ConflictError, NotFoundError, ValidationError } from "../../utils/errors";
import { uniqueSlug } from "../../utils/slugify";
import { toTagDTO } from "../../utils/dto";
import { cacheDel, cacheDelPattern, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

export async function listPublic() {
  const cached = await cacheGet<ReturnType<typeof toTagDTO>[]>(cacheKeys.tags);
  if (cached) return cached;
  const docs = await Tag.find({ deletedAt: null }).sort({ usageCount: -1, name: 1 }).limit(60).lean();
  const items = docs.map(toTagDTO);
  await cacheSet(cacheKeys.tags, items, 600);
  return items;
}

export async function listAdmin() {
  const docs = await Tag.find({ deletedAt: null }).sort({ usageCount: -1, name: 1 }).limit(200).lean();
  return docs.map(toTagDTO);
}

export async function createTag(input: { name: { en: string; km: string }; slug?: string; description?: { en?: string; km?: string } }, req: Request) {
  const slug = await uniqueSlug(input.slug || input.name.en || input.name.km, async (s) => {
    const exists = await Tag.findOne({ slug: s }).select("_id").lean();
    return !!exists;
  });
  const doc = await Tag.create({
    slug,
    name: input.name,
    description: input.description ? { en: input.description.en ?? "", km: input.description.km ?? "" } : { en: "", km: "" },
  });
  await audit(req, "create", "tag", String(doc._id), { slug });
  await cacheDel(cacheKeys.tags);
  return toTagDTO(doc);
}

export async function updateTag(id: string, input: { name?: { en: string; km: string }; slug?: string; description?: { en?: string; km?: string } }, req: Request) {
  const doc = await Tag.findById(id);
  if (!doc) throw new NotFoundError("Tag");
  if (input.name) doc.name = input.name;
  if (input.description) doc.description = { en: input.description.en ?? "", km: input.description.km ?? "" };
  if (input.slug && input.slug !== doc.slug) {
    doc.slug = await uniqueSlug(input.slug, async (s) => {
      const exists = await Tag.findOne({ slug: s, _id: { $ne: doc._id } }).select("_id").lean();
      return !!exists;
    });
  }
  await doc.save();
  await audit(req, "update", "tag", id);
  await cacheDel(cacheKeys.tags);
  await cacheDelPattern("tag:*");
  return toTagDTO(doc);
}

/** Merge a tag into another: re-point articles, delete the source. */
export async function mergeTags(sourceId: string, targetId: string, req: Request) {
  if (sourceId === targetId) throw new ValidationError("Source and target must differ");
  const [source, target] = await Promise.all([Tag.findById(sourceId), Tag.findById(targetId)]);
  if (!source || !target) throw new NotFoundError("Tag");

  await Article.updateMany({ tags: source._id }, { $addToSet: { tags: target._id } });
  await Article.updateMany({ tags: source._id }, { $pull: { tags: source._id } });
  const usage = await Article.countDocuments({ tags: target._id });
  target.usageCount = usage;
  await target.save();
  await source.deleteOne();

  await audit(req, "merge", "tag", targetId, { from: source.slug, to: target.slug });
  await cacheDel(cacheKeys.tags);
  await cacheDelPattern("tag:*");
  await cacheDelPattern("latest:*");
  return toTagDTO(target);
}

export async function deleteTag(id: string, req: Request) {
  const doc = await Tag.findById(id);
  if (!doc) throw new NotFoundError("Tag");
  const used = await Article.countDocuments({ tags: doc._id, deletedAt: null });
  if (used > 0) throw new ConflictError(`Tag is used by ${used} article(s). Merge or reassign first.`);
  await doc.deleteOne();
  await audit(req, "delete", "tag", id);
  await cacheDel(cacheKeys.tags);
  return { ok: true };
}
