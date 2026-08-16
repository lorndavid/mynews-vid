import { Article } from "../../models/article";
import { ArticleView } from "../../models/article-view";
import { Category } from "../../models/category";
import { Tag } from "../../models/tag";
import { Author } from "../../models/author";
import { toArticleDTO, toPublicArticleDTO } from "../../utils/dto";
import { paginationMeta } from "../../utils/api";
import { dayKey } from "../../utils/time";
import { cacheGet, cacheSet } from "../../utils/cache";
import { articlePopulate } from "../articles/service";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface SearchQuery {
  q?: string;
  category?: string;
  author?: string;
  tag?: string;
  type?: string;
  sort?: "relevance" | "newest";
  timeframe?: "day" | "week" | "month" | "all";
  page?: number;
  pageSize?: number;
}

export async function search(query: SearchQuery) {
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, query.pageSize ?? 12));
  const skip = (page - 1) * pageSize;

  const filter: Record<string, unknown> = { status: "published", deletedAt: null };

  if (query.category) {
    const category = await Category.findOne({ slug: query.category }).select("_id").lean();
    if (!category) return { items: [], ...paginationMeta(page, pageSize, 0) };
    filter.category = category._id;
  }
  if (query.tag) {
    const tag = await Tag.findOne({ slug: query.tag }).select("_id").lean();
    if (!tag) return { items: [], ...paginationMeta(page, pageSize, 0) };
    filter.tags = tag._id;
  }
  if (query.author) {
    const author = await Author.findOne({ slug: query.author }).select("_id").lean();
    if (!author) return { items: [], ...paginationMeta(page, pageSize, 0) };
    filter.author = author._id;
  }
  if (query.type) filter.type = query.type;

  if (query.timeframe && query.timeframe !== "all") {
    const hours = query.timeframe === "day" ? 24 : query.timeframe === "week" ? 168 : 720;
    filter.publishedAt = { $gte: new Date(Date.now() - hours * 3600_000) };
  }

  const textSearch = query.q && query.q.trim().length > 0;
  // Mongo's text index tokenizes poorly for Khmer (no spaces between words),
  // so Khmer queries fall back to a regex match on the km fields.
  const hasKhmer = textSearch && /[\u1780-\u17FF]/.test(query.q!);
  const searchFilter: Record<string, unknown> = { ...filter };
  if (textSearch && hasKhmer) {
    const rx = { $regex: escapeRegExp(query.q!.trim()), $options: "i" };
    searchFilter.$or = [{ "title.km": rx }, { "excerpt.km": rx }, { "subtitle.km": rx }];
  } else if (textSearch) {
    searchFilter.$text = { $search: query.q!.trim() };
  }

  const sort: Record<string, 1 | -1 | { $meta: "textScore" }> = textSearch && !hasKhmer && query.sort !== "newest" ? { score: { $meta: "textScore" } } : { publishedAt: -1 };

  const base = Article.find(searchFilter);
  const [total, docs] = await Promise.all([
    base.clone().countDocuments(),
    base.clone().populate(articlePopulate).sort(sort).skip(skip).limit(pageSize).lean(),
  ]);

  return { items: docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never))), ...paginationMeta(page, pageSize, total) };
}

/** Log a search query for analytics (fire-and-forget). */
export async function logSearchQuery(q: string): Promise<void> {
  try {
    const { SearchQuery } = await import("../../models/search-query");
    await SearchQuery.create({ q: q.trim().slice(0, 100), day: dayKey() });
  } catch {
    /* best-effort */
  }
}

export interface SearchStats {
  topQueries: { q: string; count: number }[];
}

export async function searchStats(): Promise<SearchStats> {
  const cached = await cacheGet<SearchStats>("search-stats");
  if (cached) return cached;
  const { SearchQuery } = await import("../../models/search-query");
  const topQueries = await SearchQuery.aggregate<{ q: string; count: number }>([
    { $match: { day: { $gte: dayKey(new Date(Date.now() - 7 * 24 * 3600_000)) } } },
    { $group: { _id: "$q", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 20 },
    { $project: { _id: 0, q: "$_id", count: 1 } },
  ]);
  const stats = { topQueries };
  await cacheSet("search-stats", stats, 600);
  return stats;
}

/** Analytics views aggregation for the dashboard. */
export async function viewStats(days = 14) {
  const cached = await cacheGet<unknown>("view-stats");
  if (cached) return cached;
  const rows = await ArticleView.aggregate<{ _id: string; views: number }>([
    { $match: { day: { $gte: dayKey(new Date(Date.now() - days * 24 * 3600_000)) } } },
    { $group: { _id: "$day", views: { $sum: "$count" } } },
    { $sort: { _id: 1 } },
  ]);
  const stats = rows.map((r) => ({ day: r._id, views: r.views }));
  await cacheSet("view-stats", stats, 300);
  return stats;
}
