import { Article } from "../../models/article";
import { ArticleView } from "../../models/article-view";
import { User } from "../../models/user";
import { Comment } from "../../models/comment";
import { Advertisement } from "../../models/advertisement";
import { Author } from "../../models/author";
import { dayKey } from "../../utils/time";
import { cacheGet, cacheSet } from "../../utils/cache";
import { articlePopulate } from "../articles/service";
import { toArticleDTO } from "../../utils/dto";

const dayStart = () => new Date(new Date().setHours(0, 0, 0, 0));
const weekStart = () => new Date(Date.now() - 7 * 24 * 3600_000);

/** Dashboard summary — all numbers come from real collections. */
export async function dashboardStats() {
  const cached = await cacheGet<unknown>("analytics:dashboard");
  if (cached) return cached;

  const today = dayKey();
  const [totalArticles, publishedToday, drafts, scheduled, publishedTotal, viewsToday, viewsWeek, pendingComments, activeAds, totalAuthors, activeUsers] =
    await Promise.all([
      Article.countDocuments({ deletedAt: null }),
      Article.countDocuments({ status: "published", publishedAt: { $gte: dayStart() } }),
      Article.countDocuments({ status: "draft", deletedAt: null }),
      Article.countDocuments({ status: "scheduled", deletedAt: null }),
      Article.countDocuments({ status: "published", deletedAt: null }),
      ArticleView.aggregate([{ $match: { day: today } }, { $group: { _id: null, views: { $sum: "$count" } } }]),
      ArticleView.aggregate([{ $match: { day: { $gte: dayKey(weekStart()) } } }, { $group: { _id: null, views: { $sum: "$count" } } }]),
      Comment.countDocuments({ status: "pending" }),
      Advertisement.countDocuments({ status: "active", deletedAt: null }),
      Author.countDocuments({ deletedAt: null }),
      User.countDocuments({ status: "active" }),
    ]);

  const topArticle = await Article.findOne({ status: "published", deletedAt: null })
    .populate(articlePopulate)
    .sort({ "stats.views": -1 })
    .lean();

  const stats = {
    articles: { total: totalArticles, publishedToday, drafts, scheduled, published: publishedTotal },
    views: { today: viewsToday[0]?.views ?? 0, week: viewsWeek[0]?.views ?? 0 },
    engagement: { pendingComments },
    ads: { active: activeAds },
    team: { authors: totalAuthors, activeUsers },
    topArticle: topArticle ? toArticleDTO(topArticle as never) : null,
  };
  await cacheSet("analytics:dashboard", stats, 120);
  return stats;
}

export async function viewsSeries(days = 14) {
  const rows = await ArticleView.aggregate<{ _id: string; views: number }>([
    { $match: { day: { $gte: dayKey(new Date(Date.now() - days * 24 * 3600_000)) } } },
    { $group: { _id: "$day", views: { $sum: "$count" } } },
    { $sort: { _id: 1 } },
  ]);
  return rows.map((r) => ({ day: r._id, views: r.views }));
}

export async function publishedSeries(days = 14) {
  const start = new Date(Date.now() - days * 24 * 3600_000);
  const rows = await Article.aggregate<{ _id: string; count: number }>([
    { $match: { status: "published", publishedAt: { $gte: start } } },
    { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$publishedAt", timezone: "Asia/Phnom_Penh" } }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);
  return rows.map((r) => ({ day: r._id, count: r.count }));
}

export async function categoryPerformance() {
  const rows = await Article.aggregate<{ _id: string; views: number; count: number }>([
    { $match: { status: "published", deletedAt: null } },
    { $group: { _id: "$category", views: { $sum: "$stats.views" }, count: { $sum: 1 } } },
    { $sort: { views: -1 } },
    { $limit: 10 },
  ]);
  const { Category } = await import("../../models/category");
  const cats = await Category.find({ _id: { $in: rows.map((r) => r._id) } }).select("slug name").lean();
  const map = new Map(cats.map((c) => [String(c._id), c]));
  return rows.map((r) => ({ category: map.get(String(r._id))?.name ?? { en: "—", km: "—" }, slug: map.get(String(r._id))?.slug ?? "", views: r.views, articles: r.count }));
}

export async function topArticles(limit = 10) {
  const docs = await Article.find({ status: "published", deletedAt: null })
    .populate(articlePopulate)
    .sort({ "stats.views": -1 })
    .limit(limit)
    .lean();
  return docs.map((d) => toArticleDTO(d as never));
}

export async function authorPerformance() {
  const rows = await Article.aggregate<{ _id: string; views: number; count: number }>([
    { $match: { status: "published", deletedAt: null, author: { $ne: null } } },
    { $group: { _id: "$author", views: { $sum: "$stats.views" }, count: { $sum: 1 } } },
    { $sort: { views: -1 } },
    { $limit: 10 },
  ]);
  const authors = await Author.find({ _id: { $in: rows.map((r) => r._id) } }).select("slug name nameKhmer").lean();
  const map = new Map(authors.map((a) => [String(a._id), a]));
  return rows.map((r) => ({ author: map.get(String(r._id))?.name ?? "—", slug: map.get(String(r._id))?.slug ?? "", views: r.views, articles: r.count }));
}

export async function adPerformance() {
  const cached = await cacheGet<unknown>("analytics:ads");
  if (cached) return cached;
  const ads = await Advertisement.find({ deletedAt: null }).sort({ "stats.impressions": -1 }).limit(10).lean();
  const items = ads.map((a) => ({
    name: a.name,
    placement: a.placement,
    impressions: a.stats.impressions,
    clicks: a.stats.clicks,
    ctr: a.stats.impressions > 0 ? Math.round((a.stats.clicks / a.stats.impressions) * 10000) / 100 : 0,
  }));
  await cacheSet("analytics:ads", items, 300);
  return items;
}
