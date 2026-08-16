import { BreakingNews } from "../../models/breaking-news";
import type { AuthRequest } from "../../middleware/auth";
import { Article } from "../../models/article";
import { NotFoundError, ValidationError } from "../../utils/errors";
import { sanitizeText } from "../../utils/sanitize";
import { toBreakingDTO, type BreakingItemDTO } from "../../utils/dto";
import { cacheDel, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

/** Active breaking news (cached for the public site). */
export async function listActive() {
  const cached = await cacheGet<BreakingItemDTO[]>(cacheKeys.breaking);
  if (cached) return cached;
  const now = new Date();
  const docs = await BreakingNews.find({
    status: "active",
    $and: [{ $or: [{ startsAt: null }, { startsAt: { $lte: now } }] }, { $or: [{ endsAt: null }, { endsAt: { $gte: now } }] }],
  })
    .populate("article", "slug")
    .sort({ priority: -1, startsAt: -1 })
    .limit(5)
    .lean();

  const items = docs.map((d) => toBreakingDTO(d, (d.article as { slug?: string } | null | undefined)?.slug));
  await cacheSet(cacheKeys.breaking, items, 60);
  return items;
}

export async function listAdmin() {
  const docs = await BreakingNews.find().populate("article", "slug title").sort({ createdAt: -1 }).lean();
  return docs.map((d) => ({
    id: String(d._id),
    headline: d.headline,
    priority: d.priority,
    status: d.status,
    startsAt: d.startsAt?.toISOString() ?? null,
    endsAt: d.endsAt?.toISOString() ?? null,
    article: d.article
      ? { id: String((d.article as { _id: unknown })._id), slug: (d.article as { slug?: string }).slug, title: (d.article as { title?: { en?: string; km?: string } }).title }
      : null,
    createdAt: d.createdAt.toISOString(),
  }));
}

export interface BreakingInput {
  headline: { en: string; km: string };
  article?: string;
  priority?: number;
  status?: "draft" | "scheduled" | "active" | "inactive";
  startsAt?: string;
  endsAt?: string;
}

export async function createBreaking(input: BreakingInput, req: AuthRequest) {
  const doc = await BreakingNews.create({
    headline: { en: sanitizeText(input.headline.en ?? ""), km: sanitizeText(input.headline.km ?? "") },
    article: input.article,
    priority: input.priority ?? 0,
    status: input.status ?? "draft",
    startsAt: input.startsAt ? new Date(input.startsAt) : null,
    endsAt: input.endsAt ? new Date(input.endsAt) : null,
    createdBy: req.user?._id,
  });
  await audit(req, "create", "breaking-news", String(doc._id));
  await cacheDel(cacheKeys.breaking);
  return doc;
}

export async function updateBreaking(id: string, input: BreakingInput, req: AuthRequest) {
  const doc = await BreakingNews.findById(id);
  if (!doc) throw new NotFoundError("Breaking news item");
  if (input.headline) doc.headline = { en: sanitizeText(input.headline.en ?? ""), km: sanitizeText(input.headline.km ?? "") };
  if (input.article !== undefined) doc.article = input.article as never;
  if (input.priority !== undefined) doc.priority = input.priority;
  if (input.status !== undefined) doc.status = input.status;
  if (input.startsAt !== undefined) doc.startsAt = input.startsAt ? new Date(input.startsAt) : null;
  if (input.endsAt !== undefined) doc.endsAt = input.endsAt ? new Date(input.endsAt) : null;
  await doc.save();
  await audit(req, "update", "breaking-news", id);
  await cacheDel(cacheKeys.breaking);
  return doc;
}

export async function deleteBreaking(id: string, req: AuthRequest) {
  const doc = await BreakingNews.findById(id);
  if (!doc) throw new NotFoundError("Breaking news item");
  await doc.deleteOne();
  await audit(req, "delete", "breaking-news", id);
  await cacheDel(cacheKeys.breaking);
  return { ok: true };
}

export async function setStatus(id: string, status: "active" | "inactive") {
  const doc = await BreakingNews.findById(id);
  if (!doc) throw new NotFoundError("Breaking news item");
  doc.status = status;
  if (status === "active" && !doc.startsAt) doc.startsAt = new Date();
  await doc.save();
  await cacheDel(cacheKeys.breaking);
  return doc;
}
