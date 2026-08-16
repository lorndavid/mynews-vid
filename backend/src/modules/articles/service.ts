import crypto from "node:crypto";
import type { Request } from "express";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";
import type { AuthRequest } from "../../middleware/auth";
import { env } from "../../config/env";
import { Article, type ArticleDoc, type ArticleStatus, type ArticleType } from "../../models/article";
import { ArticleRevision } from "../../models/article-revision";
import { Redirect } from "../../models/redirect";
import { Category } from "../../models/category";
import { Tag } from "../../models/tag";
import { Author } from "../../models/author";
import { ArticleView } from "../../models/article-view";
import { SiteSetting } from "../../models/site-setting";
import { redis } from "../../config/db";
import { ConflictError, NotFoundError, ValidationError, AuthorizationError } from "../../utils/errors";
import { parsePage, paginationMeta } from "../../utils/api";
import { slugify, uniqueSlug } from "../../utils/slugify";
import { sanitizeBlocks, sanitizeText } from "../../utils/sanitize";
import { readingTimeFromBlocks, dayKey } from "../../utils/time";
import { toArticleDTO, toPublicArticleDTO, type ArticleDTO } from "../../utils/dto";
import { cacheDel, cacheDelPattern, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";
import { schedulePublish, cancelScheduledPublish } from "../../jobs/queue";
import { notifyToAdmins, notifyBroadcast } from "../notifications/service";

const POPULATE = [
  { path: "category", select: "slug name" },
  { path: "subcategory", select: "slug name" },
  { path: "author", select: "slug name nameKhmer" },
  { path: "tags", select: "slug name" },
  { path: "featuredImage" },
  { path: "gallery" },
  { path: "sponsoredBy", select: "slug name nameKhmer tagline" },
  { path: "video.thumbnailId" },
];

export const articlePopulate = POPULATE;

/* ═══════════════════════ PUBLIC ═══════════════════════ */

function publicFilter(extra: Record<string, unknown> = {}) {
  return { status: "published", deletedAt: null, publishedAt: { $ne: null, $lte: new Date() }, ...extra };
}

export async function listPublic(query: Record<string, unknown>) {
  const { page, pageSize, skip, limit } = parsePage(query);
  const filter: Record<string, unknown> = publicFilter();

  if (query.category) filter.category = await categoryIdBySlug(String(query.category));
  if (query.tag) filter.tags = await tagIdBySlug(String(query.tag));
  if (query.author) filter.author = await authorIdBySlug(String(query.author));
  if (query.type) filter.type = query.type;

  const sort: Record<string, 1 | -1> = {};
  if (query.sort === "oldest") sort.publishedAt = 1;
  else if (query.sort === "views") sort["stats.views"] = -1;
  else sort.publishedAt = -1;

  const [total, docs] = await Promise.all([
    Article.countDocuments(filter),
    Article.find(filter).populate(POPULATE).sort(sort).skip(skip).limit(limit).lean(),
  ]);
  return { items: docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never))), total, page, pageSize };
}

export async function latest(limit = 12, excludeSlug?: string) {
  const cacheKey = cacheKeys.latest("all", limit);
  const cached = await cacheGet<ArticleDTO[]>(cacheKey);
  if (cached) return cached;

  const filter = publicFilter(excludeSlug ? { slug: { $ne: excludeSlug } } : {});
  const docs = await Article.find(filter).populate(POPULATE).sort({ publishedAt: -1 }).limit(limit).lean();
  const items = docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
  await cacheSet(cacheKey, items, 120);
  return items;
}

export async function featured() {
  const cached = await cacheGet<ArticleDTO[]>(cacheKeys.featured);
  if (cached) return cached;
  const docs = await Article.find(publicFilter({ "flags.featured": true }))
    .populate(POPULATE)
    .sort({ publishedAt: -1 })
    .limit(10)
    .lean();
  const items = docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
  await cacheSet(cacheKeys.featured, items, 300);
  return items;
}

export async function editorsPicks() {
  const docs = await Article.find(publicFilter({ "flags.editorsPick": true }))
    .populate(POPULATE)
    .sort({ publishedAt: -1 })
    .limit(6)
    .lean();
  return docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
}

export async function trending(limit = 6) {
  const cached = await cacheGet<ArticleDTO[]>(cacheKeys.trending);
  if (cached) return cached;
  const docs = await Article.find(publicFilter({ "flags.trending": true }))
    .populate(POPULATE)
    .sort({ "stats.trendingScore": -1, publishedAt: -1 })
    .limit(limit)
    .lean();
  const items = docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
  if (items.length > 0) await cacheSet(cacheKeys.trending, items, 300);
  return items;
}

export async function mostRead(period: "today" | "week" | "month" = "today", limit = 5) {
  const cacheKey = cacheKeys.mostRead(period);
  const cached = await cacheGet<ArticleDTO[]>(cacheKey);
  if (cached) return cached;

  const now = new Date();
  const start =
    period === "today"
      ? new Date(new Date().setHours(0, 0, 0, 0))
      : period === "week"
        ? new Date(now.getTime() - 7 * 24 * 3600_000)
        : new Date(now.getTime() - 30 * 24 * 3600_000);

  const top = await ArticleView.aggregate<{ _id: string; views: number }>([
    { $match: { day: { $gte: dayKey(start) } } },
    { $group: { _id: "$article", views: { $sum: "$count" } } },
    { $sort: { views: -1 } },
    { $limit: limit * 3 },
  ]);

  const ids = top.map((t) => t._id);
  if (ids.length === 0) {
    const fallback = await Article.find(publicFilter()).populate(POPULATE).sort({ "stats.views": -1 }).limit(limit).lean();
    return fallback.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
  }
  const docs = await Article.find({ _id: { $in: ids }, ...publicFilter() }).populate(POPULATE).lean();
  const byId = new Map(docs.map((d) => [String(d._id), d]));
  const items = top
    .map((t) => byId.get(String(t._id)))
    .filter((d): d is NonNullable<typeof d> => !!d)
    .slice(0, limit)
    .map((d) => toPublicArticleDTO(toArticleDTO(d as never)));

  await cacheSet(cacheKey, items, 300);
  return items;
}

export async function related(articleId: string, limit = 3) {
  const article = await Article.findById(articleId).lean();
  if (!article) return [];
  const docs = await Article.find({
    ...publicFilter({ _id: { $ne: article._id } }),
    $or: [{ category: article.category }, { tags: { $in: article.tags } }, { type: article.type }],
  })
    .populate(POPULATE)
    .sort({ publishedAt: -1 })
    .limit(limit)
    .lean();
  return docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
}

export async function getPublicBySlug(slug: string) {
  const doc = await Article.findOne({ slug, status: "published", deletedAt: null, publishedAt: { $ne: null, $lte: new Date() } })
    .populate(POPULATE)
    .lean();
  if (!doc) throw new NotFoundError("Article");
  return toPublicArticleDTO(toArticleDTO(doc as never));
}

export async function getPublicById(id: string) {
  const doc = await Article.findOne({ _id: id, status: "published", deletedAt: null }).populate(POPULATE).lean();
  if (!doc) throw new NotFoundError("Article");
  return toPublicArticleDTO(toArticleDTO(doc as never));
}

/** Lightweight deduped view tracking: Redis per-day counter, cookie-scoped client id. */
export async function recordView(articleId: string, req: Request): Promise<void> {
  try {
    const day = dayKey();
    let clientId = (req.cookies as Record<string, string> | undefined)?.sv_vid;
    if (!clientId) {
      clientId = crypto.randomBytes(12).toString("hex");
      resCookie(req, clientId);
    }
    const dedupeKey = `viewed:${articleId}:${day}:${clientId}`;
    const seen = await redis.set(dedupeKey, "1", "EX", 26 * 3600, "NX");
    if (seen !== "OK") return;
    await redis.incr(`views:${articleId}:${day}`);
  } catch {
    /* view tracking is best-effort */
  }
}

function resCookie(req: Request, clientId: string) {
  // Attach a Set-Cookie via the response object (accessed lazily in the controller).
  (req as Request & { _viewCookie?: string })._viewCookie = `sv_vid=${clientId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${365 * 24 * 3600}`;
}

export function takeViewCookie(req: Request): string | undefined {
  return (req as Request & { _viewCookie?: string })._viewCookie;
}

/* ═══════════════════════ ADMIN ═══════════════════════ */

export interface ArticleInput {
  title: { en: string; km: string };
  slug?: string;
  subtitle?: { en?: string; km?: string };
  excerpt: { en: string; km: string };
  content: unknown[];
  category: string;
  subcategory?: string;
  author?: string;
  tags?: string[];
  featuredImage?: string;
  gallery?: string[];
  video?: { url?: string; duration?: string; thumbnailId?: string };
  type: ArticleType;
  seo?: { title?: { en?: string; km?: string }; description?: { en?: string; km?: string }; canonical?: string; robots?: string };
  social?: { title?: { en?: string; km?: string }; description?: { en?: string; km?: string }; imageId?: string };
  flags?: { featured?: boolean; editorsPick?: boolean; breaking?: boolean };
  sponsoredBy?: string;
}

async function resolveRefs(input: ArticleInput) {
  const category = await Category.findOne({ slug: input.category, deletedAt: null });
  if (!category) throw new ValidationError(`Unknown category: ${input.category}`);
  const subcategory = input.subcategory ? await Category.findOne({ slug: input.subcategory, deletedAt: null }) : null;
  const author = input.author ? await Author.findOne({ slug: input.author, deletedAt: null }) : null;
  const tags = input.tags?.length ? await Tag.find({ slug: { $in: input.tags }, deletedAt: null }) : [];
  return { category, subcategory, author, tags };
}

export async function listAdmin(query: Record<string, unknown>) {
  const { page, pageSize, skip, limit } = parsePage(query);
  const filter: Record<string, unknown> = { deletedAt: null };
  if (query.status) filter.status = query.status;
  if (query.category) filter.category = await categoryIdBySlug(String(query.category));
  if (query.author) filter.author = await authorIdBySlug(String(query.author));
  if (query.q) {
    const rx = { $regex: String(query.q), $options: "i" };
    filter.$or = [{ "title.en": rx }, { "title.km": rx }, { slug: rx }];
  }

  const [total, docs] = await Promise.all([
    Article.countDocuments(filter),
    Article.find(filter).populate(POPULATE).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean(),
  ]);
  return { items: docs.map((d) => toArticleDTO(d as never)), ...paginationMeta(page, pageSize, total) };
}

export async function getAdmin(id: string) {
  const doc = await Article.findById(id).populate(POPULATE).lean();
  if (!doc || doc.deletedAt) throw new NotFoundError("Article");
  return toArticleDTO(doc as never);
}

export async function createArticle(input: ArticleInput, userId: string, req: Request) {
  const { category, subcategory, author, tags } = await resolveRefs(input);
  const slug = await uniqueSlug(input.slug || input.title.en || input.title.km, async (s) => {
    const exists = await Article.findOne({ slug: s, deletedAt: null }).select("_id").lean();
    return !!exists;
  });

  const content = sanitizeBlocks(input.content as never);
  const article = await Article.create({
    title: { en: sanitizeText(input.title.en ?? ""), km: sanitizeText(input.title.km ?? "") },
    slug,
    subtitle: input.subtitle ? { en: sanitizeText(input.subtitle.en ?? ""), km: sanitizeText(input.subtitle.km ?? "") } : undefined,
    excerpt: { en: sanitizeText(input.excerpt?.en ?? ""), km: sanitizeText(input.excerpt?.km ?? "") },
    content,
    category: category._id,
    subcategory: subcategory?._id ?? null,
    author: author?._id ?? null,
    tags: tags.map((t) => t._id),
    featuredImage: input.featuredImage ? new Types.ObjectId(input.featuredImage) : null,
    gallery: (input.gallery ?? []).map((g) => new Types.ObjectId(g)),
    video: input.video,
    type: input.type ?? "news",
    status: "draft" as ArticleStatus,
    seo: input.seo,
    social: input.social,
    flags: input.flags ?? {},
    sponsoredBy: input.sponsoredBy ? new Types.ObjectId(input.sponsoredBy) : null,
    readingTime: readingTimeFromBlocks(content as never),
    createdBy: new Types.ObjectId(userId),
    updatedBy: new Types.ObjectId(userId),
  });

  await bumpTagUsage(tags.map((t) => t._id));
  await saveRevision(article, userId, "created");
  await audit(req, "create", "article", String(article._id), { slug });
  await invalidateArticleCaches();
  return getAdmin(String(article._id));
}

export async function updateArticle(id: string, input: ArticleInput, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");

  const { category, subcategory, author, tags } = await resolveRefs(input);
  const oldSlug = article.slug;

  let newSlug = article.slug;
  if (input.slug && input.slug !== article.slug) {
    newSlug = await uniqueSlug(input.slug, async (s) => {
      const exists = await Article.findOne({ slug: s, deletedAt: null, _id: { $ne: article._id } }).select("_id").lean();
      return !!exists;
    });
  }

  const content = sanitizeBlocks(input.content as never);

  article.title = { en: sanitizeText(input.title.en ?? ""), km: sanitizeText(input.title.km ?? "") };
  article.slug = newSlug;
  if (input.subtitle) article.subtitle = { en: sanitizeText(input.subtitle.en ?? ""), km: sanitizeText(input.subtitle.km ?? "") };
  article.excerpt = { en: sanitizeText(input.excerpt?.en ?? ""), km: sanitizeText(input.excerpt?.km ?? "") };
  article.content = content;
  article.category = category._id;
  article.subcategory = subcategory?._id ?? null;
  article.author = author?._id ?? null;
  article.tags = tags.map((t) => t._id);
  article.featuredImage = input.featuredImage ? new Types.ObjectId(input.featuredImage) : null;
  article.gallery = (input.gallery ?? []).map((g) => new Types.ObjectId(g));
  if (input.video) {
    article.video = {
      url: input.video.url,
      duration: input.video.duration,
      thumbnailId: input.video.thumbnailId ? new Types.ObjectId(input.video.thumbnailId) : article.video?.thumbnailId,
    };
  }
  article.type = input.type ?? article.type;
  if (input.seo) {
    article.seo = {
      title: input.seo.title ? { en: input.seo.title.en ?? "", km: input.seo.title.km ?? "" } : undefined,
      description: input.seo.description ? { en: input.seo.description.en ?? "", km: input.seo.description.km ?? "" } : undefined,
      canonical: input.seo.canonical,
      robots: input.seo.robots,
    };
  }
  if (input.social) {
    article.social = {
      title: input.social.title ? { en: input.social.title.en ?? "", km: input.social.title.km ?? "" } : undefined,
      description: input.social.description ? { en: input.social.description.en ?? "", km: input.social.description.km ?? "" } : undefined,
      imageId: input.social.imageId ? new Types.ObjectId(input.social.imageId) : article.social?.imageId,
    };
  }
  article.flags = { ...article.flags, ...(input.flags ?? {}) };
  article.sponsoredBy = input.sponsoredBy ? new Types.ObjectId(input.sponsoredBy) : null;
  article.readingTime = readingTimeFromBlocks(content as never);
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();

  if (oldSlug !== newSlug) {
    article.slugHistory.push({ slug: oldSlug, changedAt: new Date() });
    await article.save();
    await Redirect.updateOne({ from: oldSlug }, { $set: { to: newSlug, type: 301 } }, { upsert: true });
    await audit(req, "slug_change", "article", id, { from: oldSlug, to: newSlug });
  }

  await bumpTagUsage(tags.map((t) => t._id));
  await saveRevision(article, userId, "updated");
  await audit(req, "update", "article", id, { slug: newSlug });
  await invalidateArticleCaches();
  return getAdmin(id);
}

/* ── Workflow ── */

export async function submitForReview(id: string, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");
  if (!["draft", "rejected", "approved"].includes(article.status)) throw new ValidationError(`Cannot submit article in status ${article.status}`);
  article.status = "in_review";
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await saveRevision(article, userId, "submitted for review");
  await audit(req, "submit", "article", id);
  await notifyToAdmins(
    "article_submitted",
    { en: "Article submitted for review", km: "អត្ថបទត្រូវបានដាក់ស្នើសម្រាប់ការត្រួតពិនិត្យ" },
    { en: `"${article.title.en || article.title.km}" awaits review`, km: `អត្ថបទ "${article.title.km || article.title.en}" រង់ចាំការត្រួតពិនិត្យ` },
    "article",
    id,
  );
  return getAdmin(id);
}

export async function review(id: string, decision: "approve" | "reject", note: string | undefined, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");
  if (article.status !== "in_review") throw new ValidationError("Article is not awaiting review");

  article.status = decision === "approve" ? "approved" : "rejected";
  article.reviewNote = note ?? null;
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await saveRevision(article, userId, decision === "approve" ? "approved" : `rejected: ${note ?? ""}`);
  await audit(req, decision === "approve" ? "approve" : "reject", "article", id, { note });
  return getAdmin(id);
}

export async function publish(id: string, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");
  if (!["draft", "approved", "scheduled"].includes(article.status)) {
    throw new ValidationError(`Cannot publish article in status ${article.status}`);
  }
  article.status = "published";
  article.publishedAt = new Date();
  article.scheduledAt = null;
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await cancelScheduledPublish(id).catch(() => undefined);
  await saveRevision(article, userId, "published");
  await audit(req, "publish", "article", id);
  await invalidateArticleCaches();
  return getAdmin(id);
}

export async function schedule(id: string, at: Date, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");
  if (!["draft", "approved", "in_review"].includes(article.status) && article.status !== "scheduled") {
    throw new ValidationError(`Cannot schedule article in status ${article.status}`);
  }
  if (at.getTime() <= Date.now()) throw new ValidationError("Scheduled time must be in the future");

  article.status = "scheduled";
  article.scheduledAt = at;
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await schedulePublish(id, at);
  await saveRevision(article, userId, `scheduled for ${at.toISOString()}`);
  await audit(req, "schedule", "article", id, { at: at.toISOString() });
  await invalidateArticleCaches();
  return getAdmin(id);
}

export async function unpublish(id: string, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");
  article.status = "draft";
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await audit(req, "unpublish", "article", id);
  await invalidateArticleCaches();
  return getAdmin(id);
}

export async function archive(id: string, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");
  article.status = "archived";
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await audit(req, "archive", "article", id);
  await invalidateArticleCaches();
  return getAdmin(id);
}

export async function restore(id: string, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article) throw new NotFoundError("Article");
  article.status = article.status === "archived" ? "draft" : article.status;
  article.deletedAt = null;
  article.deletedBy = null;
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await audit(req, "restore", "article", id);
  return getAdmin(id);
}

export async function softDelete(id: string, userId: string, req: Request) {
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");
  article.deletedAt = new Date();
  article.deletedBy = new Types.ObjectId(userId);
  await article.save();
  await audit(req, "delete", "article", id);
  await invalidateArticleCaches();
  return { ok: true };
}

export async function duplicate(id: string, userId: string, req: Request) {
  const article = await Article.findById(id).populate(POPULATE).lean();
  if (!article) throw new NotFoundError("Article");
  const slug = await uniqueSlug(`${article.slug}-copy`, async (s) => {
    const exists = await Article.findOne({ slug: s, deletedAt: null }).select("_id").lean();
    return !!exists;
  });
  const copy = await Article.create({
    title: article.title,
    slug,
    subtitle: article.subtitle,
    excerpt: article.excerpt,
    content: article.content,
    category: article.category,
    subcategory: article.subcategory ?? null,
    author: article.author ?? null,
    tags: article.tags ?? [],
    featuredImage: article.featuredImage ?? null,
    gallery: article.gallery ?? [],
    video: article.video,
    type: article.type,
    status: "draft",
    seo: article.seo,
    social: article.social,
    flags: {},
    readingTime: article.readingTime,
    createdBy: new Types.ObjectId(userId),
    updatedBy: new Types.ObjectId(userId),
  });
  await audit(req, "duplicate", "article", String(copy._id), { from: id });
  return getAdmin(String(copy._id));
}

/* ── Revisions ── */

async function saveRevision(article: ArticleDoc, userId: string, note: string) {
  const count = await ArticleRevision.countDocuments({ article: article._id });
  await ArticleRevision.create({
    article: article._id,
    editedBy: new Types.ObjectId(userId),
    version: count + 1,
    title: article.title,
    excerpt: article.excerpt,
    content: article.content,
    category: article.category,
    subcategory: article.subcategory ?? null,
    tags: article.tags ?? [],
    type: article.type,
    status: article.status,
    note,
  });
}

export async function listRevisions(id: string) {
  await ensureArticle(id);
  const revisions = await ArticleRevision.find({ article: id })
    .populate("editedBy", "name")
    .sort({ version: -1 })
    .limit(100)
    .lean();
  return revisions.map((r) => ({
    id: String(r._id),
    version: r.version,
    editedBy: (r.editedBy as unknown as { name?: string } | null | undefined)?.name ?? "system",
    createdAt: r.createdAt.toISOString(),
    note: r.note,
    status: r.status,
  }));
}

export async function getRevision(id: string, revisionId: string) {
  await ensureArticle(id);
  const revision = await ArticleRevision.findOne({ _id: revisionId, article: id })
    .populate("editedBy", "name")
    .lean();
  if (!revision) throw new NotFoundError("Revision");
  return {
    id: String(revision._id),
    version: revision.version,
    editedBy: (revision.editedBy as unknown as { name?: string } | null | undefined)?.name ?? "system",
    createdAt: revision.createdAt.toISOString(),
    note: revision.note,
    article: {
      title: revision.title,
      excerpt: revision.excerpt,
      content: revision.content,
      category: String(revision.category),
      subcategory: revision.subcategory ? String(revision.subcategory) : undefined,
      tags: (revision.tags ?? []).map(String),
      type: revision.type,
    },
  };
}

export async function restoreRevision(id: string, revisionId: string, userId: string, req: Request) {
  const revision = await ArticleRevision.findById(revisionId);
  if (!revision || String(revision.article) !== id) throw new NotFoundError("Revision");
  const article = await Article.findById(id);
  if (!article || article.deletedAt) throw new NotFoundError("Article");

  article.title = revision.title;
  article.excerpt = revision.excerpt;
  article.content = revision.content;
  article.category = revision.category;
  article.subcategory = revision.subcategory ?? null;
  article.tags = revision.tags ?? [];
  article.type = revision.type as ArticleType;
  article.updatedBy = new Types.ObjectId(userId);
  await article.save();
  await saveRevision(article, userId, `restored from v${revision.version}`);
  await audit(req, "restore_revision", "article", id, { revision: revisionId });
  await invalidateArticleCaches();
  return getAdmin(id);
}

/* ── Preview ── */

export function createPreviewToken(id: string): string {
  return jwt.sign({ sub: id, type: "preview" }, env.JWT_ACCESS_SECRET, { expiresIn: "30m" });
}

export async function getPreview(id: string, token: string) {
  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as { sub: string; type: string };
    if (payload.type !== "preview" || payload.sub !== id) throw new Error("bad token");
  } catch {
    throw new AuthorizationError("Invalid or expired preview token");
  }
  const doc = await Article.findById(id).populate(POPULATE).lean();
  if (!doc || doc.deletedAt) throw new NotFoundError("Article");
  return toArticleDTO(doc as never);
}

/* ── Homepage editorial config ── */

export async function getHomepageConfig() {
  const setting = await SiteSetting.findOne({ key: "homepage.config" }).lean();
  return setting?.value ?? null;
}

export async function setHomepageConfig(config: unknown, req: AuthRequest) {
  await SiteSetting.findOneAndUpdate(
    { key: "homepage.config" },
    { $set: { value: config, group: "homepage", updatedBy: req.user?._id } },
    { upsert: true },
  );
  await audit(req, "update", "homepage");
  await cacheDel("homepage");
  return config;
}

/* ── Helpers ── */

async function ensureArticle(id: string) {
  const article = await Article.findById(id).select("_id").lean();
  if (!article) throw new NotFoundError("Article");
}

async function categoryIdBySlug(slug: string) {
  const category = await Category.findOne({ slug }).select("_id").lean();
  if (!category) throw new ValidationError(`Unknown category: ${slug}`);
  return category._id;
}

async function tagIdBySlug(slug: string) {
  const tag = await Tag.findOne({ slug }).select("_id").lean();
  if (!tag) throw new ValidationError(`Unknown tag: ${slug}`);
  return tag._id;
}

async function authorIdBySlug(slug: string) {
  const author = await Author.findOne({ slug }).select("_id").lean();
  if (!author) throw new ValidationError(`Unknown author: ${slug}`);
  return author._id;
}

async function bumpTagUsage(tagIds: Types.ObjectId[]) {
  if (tagIds.length === 0) return;
  await Tag.updateMany({ _id: { $in: tagIds } }, { $inc: { usageCount: 1 } });
}

export async function invalidateArticleCaches() {
  await Promise.all([
    cacheDel("featured", "trending", "homepage", "most-read:today", "most-read:week", "most-read:month"),
    cacheDelPattern("latest:*"),
    cacheDelPattern("category:*"),
    cacheDelPattern("article:*"),
    cacheDelPattern("author:*"),
    cacheDelPattern("tag:*"),
  ]);
}

export { slugify };
