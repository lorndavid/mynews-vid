import { LiveTickerItem, type LiveTickerItemDoc } from "../../models/live-ticker-item";
import type { AuthRequest } from "../../middleware/auth";
import { NotFoundError } from "../../utils/errors";
import { sanitizeText } from "../../utils/sanitize";
import { cacheDel, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

export interface TickerItemDTO {
  id: string;
  text: { en: string; km: string };
  /** Final link target: `/article/{slug}` for linked articles, else custom URL. */
  url: string | null;
  articleSlug?: string;
  priority: number;
  status: string;
  startsAt: string | null;
  endsAt: string | null;
  sortOrder: number;
  createdAt: string;
}

function toDTO(doc: LiveTickerItemDoc & { article?: { slug?: string } | null }): TickerItemDTO {
  const slug = (doc.article as { slug?: string } | null | undefined)?.slug;
  const articleUrl = slug ? `/article/${slug}` : null;
  return {
    id: String(doc._id),
    text: { en: doc.text.en ?? "", km: doc.text.km ?? "" },
    url: articleUrl ?? doc.url ?? null,
    articleSlug: slug,
    priority: doc.priority ?? 0,
    status: doc.status,
    startsAt: doc.startsAt?.toISOString() ?? null,
    endsAt: doc.endsAt?.toISOString() ?? null,
    sortOrder: doc.sortOrder ?? 0,
    createdAt: doc.createdAt.toISOString(),
  };
}

/** Active ticker items (public, cached). */
export async function listActive(): Promise<TickerItemDTO[]> {
  const cached = await cacheGet<TickerItemDTO[]>(cacheKeys.ticker);
  if (cached) return cached;
  const now = new Date();
  const docs = await LiveTickerItem.find({
    status: "active",
    $and: [{ $or: [{ startsAt: null }, { startsAt: { $lte: now } }] }, { $or: [{ endsAt: null }, { endsAt: { $gte: now } }] }],
  })
    .populate("article", "slug")
    .sort({ sortOrder: 1, priority: -1, createdAt: -1 })
    .limit(50)
    .lean();
  const items = docs.map((d) => toDTO(d));
  await cacheSet(cacheKeys.ticker, items, 60);
  return items;
}

export async function listAdmin() {
  const docs = await LiveTickerItem.find().populate("article", "slug title").sort({ sortOrder: 1, createdAt: -1 }).lean();
  return docs.map((d) => ({
    ...toDTO(d),
    article: d.article
      ? {
          id: String((d.article as { _id: unknown })._id),
          slug: (d.article as { slug?: string }).slug,
          title: (d.article as { title?: { en?: string; km?: string } }).title,
        }
      : null,
  }));
}

export interface TickerInput {
  text?: { en?: string; km?: string };
  article?: string | null;
  url?: string | null;
  priority?: number;
  status?: "draft" | "active" | "inactive";
  startsAt?: string | null;
  endsAt?: string | null;
  sortOrder?: number;
}

async function invalidate() {
  await cacheDel(cacheKeys.ticker);
}

export async function createItem(input: TickerInput, req: AuthRequest) {
  const doc = await LiveTickerItem.create({
    text: { en: sanitizeText(input.text?.en ?? ""), km: sanitizeText(input.text?.km ?? "") },
    article: input.article ?? null,
    url: input.url ? sanitizeText(input.url) : null,
    priority: input.priority ?? 0,
    status: input.status ?? "draft",
    startsAt: input.startsAt ? new Date(input.startsAt) : null,
    endsAt: input.endsAt ? new Date(input.endsAt) : null,
    sortOrder: input.sortOrder ?? (await LiveTickerItem.countDocuments()),
    createdBy: req.user?._id,
  });
  await audit(req, "create", "live-ticker", String(doc._id));
  await invalidate();
  return toDTO(doc);
}

export async function updateItem(id: string, input: TickerInput, req: AuthRequest) {
  const doc = await LiveTickerItem.findById(id);
  if (!doc) throw new NotFoundError("Ticker item");
  if (input.text) doc.text = { en: sanitizeText(input.text.en ?? ""), km: sanitizeText(input.text.km ?? "") };
  if (input.article !== undefined) doc.article = (input.article as never) ?? null;
  if (input.url !== undefined) doc.url = input.url ? sanitizeText(input.url) : null;
  if (input.priority !== undefined) doc.priority = input.priority;
  if (input.status !== undefined) doc.status = input.status;
  if (input.startsAt !== undefined) doc.startsAt = input.startsAt ? new Date(input.startsAt) : null;
  if (input.endsAt !== undefined) doc.endsAt = input.endsAt ? new Date(input.endsAt) : null;
  if (input.sortOrder !== undefined) doc.sortOrder = input.sortOrder;
  await doc.save();
  await audit(req, "update", "live-ticker", id);
  await invalidate();
  return toDTO(doc);
}

export async function deleteItem(id: string, req: AuthRequest) {
  const doc = await LiveTickerItem.findById(id);
  if (!doc) throw new NotFoundError("Ticker item");
  await doc.deleteOne();
  await audit(req, "delete", "live-ticker", id);
  await invalidate();
  return { ok: true };
}

/** Reorder items by passing the full ordered id list. */
export async function reorder(ids: string[], req: AuthRequest) {
  await Promise.all(
    ids.map((id, index) => LiveTickerItem.updateOne({ _id: id }, { $set: { sortOrder: index } })),
  );
  await audit(req, "update", "live-ticker", undefined, { action: "reorder" });
  await invalidate();
  return { ok: true, order: ids };
}
