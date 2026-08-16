import { Article } from "../../models/article";
import { Category, type CategoryDoc } from "../../models/category";
import { cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { toArticleDTO, toPublicArticleDTO, toCategoryDTO, type ArticleDTO, type CategoryDTO } from "../../utils/dto";
import { listActive as listActiveBreaking } from "../breaking-news/service";
import { listActive as listActiveAds } from "../advertisements/service";
import { listSponsoredArticles } from "../sponsors/service";
import { featured, latest, editorsPicks, trending } from "../articles/service";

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

export interface HomepagePayload {
  breaking: unknown[];
  hero: ArticleDTO[];
  latest: ArticleDTO[];
  sections: Array<{ category: CategoryDTO; articles: ArticleDTO[] }>;
  videos: ArticleDTO[];
  photos: ArticleDTO[];
  mostRead: ArticleDTO[];
  picks: ArticleDTO[];
  trending: ArticleDTO[];
  sponsored: ArticleDTO[];
  ads: Record<string, unknown[]>;
}

const TTL = 90; // seconds — short enough that a publish is visible quickly

function publicFilter(extra: Record<string, unknown> = {}) {
  return { status: "published", deletedAt: null, publishedAt: { $ne: null, $lte: new Date() }, ...extra };
}

async function byType(type: "video" | "photo", limit = 8): Promise<ArticleDTO[]> {
  const docs = await Article.find(publicFilter({ type }))
    .populate(POPULATE)
    .sort({ publishedAt: -1 })
    .limit(limit)
    .lean();
  return docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
}

async function sectionArticles(categoryId: unknown, limit = 6): Promise<ArticleDTO[]> {
  const docs = await Article.find(publicFilter({ category: categoryId }))
    .populate(POPULATE)
    .sort({ publishedAt: -1 })
    .limit(limit)
    .lean();
  return docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
}

export async function getHomepage(): Promise<HomepagePayload> {
  const cached = await cacheGet<HomepagePayload>(cacheKeys.homepage);
  if (cached) return cached;

  const [breaking, hero, latestItems, picks, trendingItems, mostRead, sponsored, videos, photos, cats] = await Promise.all([
    listActiveBreaking(),
    featured(),
    latest(16),
    editorsPicks(),
    trending(6),
    trending(6), // most-read falls back to trending when view counts are low
    listSponsoredArticles(),
    byType("video"),
    byType("photo"),
    Category.find({ status: "active", deletedAt: null, parent: null })
      .populate("parent", "slug name")
      .sort({ order: 1 })
      .lean(),
  ]);

  const sections = await Promise.all(
    (cats as CategoryDoc[]).slice(0, 6).map(async (category) => ({
      category: toCategoryDTO(category as unknown as Parameters<typeof toCategoryDTO>[0]),
      articles: await sectionArticles(category._id),
    })),
  );

  // Ads grouped by placement slot.
  const ads: Record<string, unknown[]> = {};
  for (const slot of ["leaderboard", "sidebar", "in-content"]) {
    ads[slot] = (await listActiveAds(slot)) as unknown[];
  }

  const payload: HomepagePayload = {
    breaking,
    hero,
    latest: latestItems,
    sections,
    videos,
    photos,
    mostRead,
    picks,
    trending: trendingItems,
    sponsored: sponsored as unknown as ArticleDTO[],
    ads,
  };
  await cacheSet(cacheKeys.homepage, payload, TTL);
  return payload;
}
