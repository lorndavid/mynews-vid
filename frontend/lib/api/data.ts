/**
 * Async data-source adapter.
 *
 * Mirrors the mock data layer's function surface (`lib/data`) but reads from
 * the backend public API. Pages can adopt these one at a time (`await` in
 * server components); until a page is migrated it keeps using `lib/data`.
 *
 * When the backend is unreachable these helpers fall back to the mock data
 * layer so the site never renders blank — matching the "no blank pages" rule.
 */
import type {
  Article,
  Author,
  BreakingItem,
  Category,
  Paginated,
  SearchFilters,
} from "../types";
import { API_ENABLED, qs } from "./client";
import {
  getArticleBySlug,
  getArticles,
  getEditorsPicks,
  getFeaturedArticles,
  getLatestArticles,
  getRelatedArticles,
} from "./articles";
import { getCategories, getCategoryBySlug } from "./categories";
import { getAuthors, getAuthorBySlug } from "./authors";
import { getArticlesByAuthor } from "./articles";
import { getTags } from "./tags";
import { getSponsors } from "./sponsors";
import { searchByFilters } from "./search";
import { getMostReadArticles, getTrendingArticles } from "./trending";
import { getBreakingNews } from "./breakingNews";
import { getActiveAds } from "./ads";
import { getHomepage } from "./homepage";
import {
  registerAuthor,
  registerAuthors,
  registerCategory,
  registerCategories,
  registerTags,
  registerSponsors,
} from "../data/registry";
import * as mock from "../data";

/** When the API is disabled we always use the mock layer (builds, tests). */
function isMockMode(): boolean {
  return !API_ENABLED;
}

export async function fetchArticle(slug: string): Promise<Article | undefined> {
  if (isMockMode()) return mock.getArticle(slug);
  try {
    return await getArticleBySlug(slug);
  } catch {
    return mock.getArticle(slug);
  }
}

export async function fetchLatest(limit = 12, exclude?: string): Promise<Article[]> {
  if (isMockMode()) return mock.getLatest(limit, exclude);
  try {
    return await getLatestArticles(limit, exclude);
  } catch {
    return mock.getLatest(limit, exclude);
  }
}

export async function fetchFeatured(): Promise<Article[]> {
  if (isMockMode()) return mock.getFeatured();
  try {
    return await getFeaturedArticles();
  } catch {
    return mock.getFeatured();
  }
}

export async function fetchEditorsPicks(): Promise<Article[]> {
  if (isMockMode()) return mock.getEditorsPicks();
  try {
    return await getEditorsPicks();
  } catch {
    return mock.getEditorsPicks();
  }
}

export async function fetchTrending(limit = 5): Promise<Article[]> {
  if (isMockMode()) return mock.getTrending(limit);
  try {
    return await getTrendingArticles(limit);
  } catch {
    return mock.getTrending(limit);
  }
}

export async function fetchMostRead(period: "today" | "week" | "month" = "today", limit = 5): Promise<Article[]> {
  if (isMockMode()) return mock.getTrending(limit);
  try {
    return await getMostReadArticles(period, limit);
  } catch {
    return mock.getTrending(limit);
  }
}

export async function fetchCategories(): Promise<Category[]> {
  if (isMockMode()) return mock.categories;
  try {
    const items = await getCategories();
    registerCategories(items);
    return items;
  } catch {
    return mock.categories;
  }
}

export async function fetchCategory(slug: string): Promise<Category | undefined> {
  if (isMockMode()) return mock.getCategory(slug);
  try {
    const item = await getCategoryBySlug(slug);
    registerCategory(item);
    return item;
  } catch {
    return mock.getCategory(slug);
  }
}

export async function fetchAuthors(): Promise<Author[]> {
  if (isMockMode()) return mock.authors;
  try {
    const items = await getAuthors();
    registerAuthors(items);
    return items;
  } catch {
    return mock.authors;
  }
}

export async function fetchAuthor(slug: string): Promise<Author | undefined> {
  if (isMockMode()) return mock.getAuthor(slug);
  try {
    const item = await getAuthorBySlug(slug);
    registerAuthor(item);
    return item;
  } catch {
    return mock.getAuthor(slug);
  }
}

/** Articles by an author, newest first (mock fallback mirrors the same sort). */
export async function fetchAuthorArticles(authorSlug: string, limit = 30): Promise<Article[]> {
  if (isMockMode()) return mock.getArticlesByAuthor(authorSlug).slice(0, limit);
  try {
    return await getArticlesByAuthor(authorSlug, limit);
  } catch {
    return mock.getArticlesByAuthor(authorSlug).slice(0, limit);
  }
}

export async function fetchTags(): Promise<import("../types").Tag[]> {
  if (isMockMode()) return mock.tags;
  try {
    const items = await getTags();
    registerTags(items);
    return items;
  } catch {
    return mock.tags;
  }
}

export async function fetchSponsors(): Promise<import("../types").Sponsor[]> {
  if (isMockMode()) return mock.sponsors;
  try {
    const items = await getSponsors();
    registerSponsors(items);
    return items;
  } catch {
    return mock.sponsors;
  }
}

/**
 * Load the taxonomy (categories, authors, tags, sponsors) once so the sync
 * lookups used across components resolve backend slugs. No-op in mock mode.
 */
export async function ensureTaxonomy(): Promise<void> {
  await Promise.all([fetchCategories(), fetchAuthors(), fetchTags(), fetchSponsors()]);
}

export interface NavSectionData {
  category: Category;
  articles: Article[];
}

/**
 * Navigation data: all top-level categories (backend-driven in API mode,
 * mock fallback otherwise) plus the recent stories for each mega panel.
 */
export async function fetchNavData(): Promise<{ topLevels: Category[]; subcategories: Category[]; sections: NavSectionData[] }> {
  const [allCategories, sections] = await Promise.all([fetchCategories(), fetchHomeSections()]);
  const topLevels = allCategories.filter((c) => !c.parent).sort((a, b) => a.order - b.order);
  const subcategories = allCategories.filter((c) => c.parent);
  return { topLevels, subcategories, sections };
}

export interface CategoryPageData {
  /** Articles on this page (page 1 includes the featured lead story). */
  items: Article[];
  total: number;
  totalPages: number;
  current: number;
  mostRead: Article[];
  sidebarAd: { label: { en: string; km: string }; sponsor: string } | undefined;
}

/**
 * Category landing-page data: paginated articles (page 1 reserves the first
 * slot for the featured lead), most-read list and sidebar ad.
 */
function categoryPageFromMock(slug: string, page: number, pageSize: number): CategoryPageData {
  const all = mock.articlesInCategory(slug);
  const featured = page === 1 ? all[0] : undefined;
  const rest = featured ? all.slice(1) : all;
  const { items, total, totalPages, page: current } = mock.paginate(rest, page, pageSize);
  return {
    items: featured ? [featured, ...items] : items,
    total,
    totalPages,
    current,
    mostRead: mock.getTrending(5),
    sidebarAd: mock.adBySlot.get("sidebar"),
  };
}

export async function fetchCategoryPage(slug: string, page = 1, pageSize = 8): Promise<CategoryPageData> {
  if (isMockMode()) return categoryPageFromMock(slug, page, pageSize);
  try {
    const res = await getArticles({ category: slug, page, pageSize: page === 1 ? pageSize + 1 : pageSize, sort: "newest" });
    const mostRead = await getTrendingArticles(5);
    const sidebarAd = await fetchAd("sidebar");
    const items = res.items;
    const total = Math.max(0, res.total - (page === 1 ? 1 : 0));
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    return { items, total, totalPages, current: res.page, mostRead, sidebarAd };
  } catch {
    return categoryPageFromMock(slug, page, pageSize);
  }
}

export async function fetchBreakingNews(): Promise<BreakingItem[]> {
  if (isMockMode()) return mock.breakingItems;
  try {
    return await getBreakingNews();
  } catch {
    return mock.breakingItems;
  }
}

export async function fetchRelated(article: Article, limit = 3): Promise<Article[]> {
  if (isMockMode()) return mock.getRelated(article, limit);
  try {
    return await getRelatedArticles(article.id, limit);
  } catch {
    return mock.getRelated(article, limit);
  }
}

export async function fetchSearch(filters: SearchFilters, page = 1, pageSize = 10): Promise<Paginated<Article>> {
  if (isMockMode()) return mock.searchArticles(filters, page, pageSize);
  try {
    const res = await searchByFilters(filters, page, pageSize);
    return { items: res.items, total: res.total, page: res.page, pageSize: res.pageSize, totalPages: res.totalPages };
  } catch {
    return mock.searchArticles(filters, page, pageSize);
  }
}

export async function fetchVideoStories(): Promise<Article[]> {
  if (isMockMode()) return mock.getVideoStories();
  try {
    const res = await getArticles({ type: "video", pageSize: 12, sort: "newest" });
    return res.items;
  } catch {
    return mock.getVideoStories();
  }
}

export async function fetchPhotoStories(): Promise<Article[]> {
  if (isMockMode()) return mock.getPhotoStories();
  try {
    const res = await getArticles({ type: "photo", pageSize: 12, sort: "newest" });
    return res.items;
  } catch {
    return mock.getPhotoStories();
  }
}

export async function fetchSponsoredArticles(): Promise<Article[]> {
  if (isMockMode()) return mock.getSponsoredArticles();
  try {
    const res = await getArticles({ type: "sponsored", pageSize: 6, sort: "newest" });
    return res.items;
  } catch {
    return mock.getSponsoredArticles();
  }
}

/** Homepage category sections (top-level categories in display order). */
export async function fetchHomeSections(): Promise<Array<{ category: Category; articles: Article[] }>> {
  if (isMockMode()) return mock.getHomeSections();
  try {
    const categories = await getCategories();
    const tops = categories.filter((c) => !c.parent);
    const sections = await Promise.all(
      tops.slice(0, 6).map(async (category) => {
        const res = await getArticles({ category: category.slug, pageSize: 6, sort: "newest" });
        return { category, articles: res.items };
      }),
    );
    return sections;
  } catch {
    return mock.getHomeSections();
  }
}

/** Ad unit for the homepage (first active unit in the slot). */
async function fetchAd(slot: "leaderboard" | "sidebar" | "in-content"): Promise<{ label: { en: string; km: string }; sponsor: string } | undefined> {
  if (isMockMode()) return mock.adBySlot.get(slot);
  try {
    const ads = await getActiveAds(slot);
    const ad = ads[0];
    if (!ad) return undefined;
    return { label: ad.label, sponsor: ad.sponsor };
  } catch {
    return mock.adBySlot.get(slot);
  }
}

export async function fetchLeaderboardAd() {
  return fetchAd("leaderboard");
}

export async function fetchSidebarAd() {
  return fetchAd("sidebar");
}

export async function fetchInContentAd() {
  return fetchAd("in-content");
}

export interface HomepageData {
  breaking: BreakingItem[];
  featured: Article[];
  latest: Article[];
  sections: Array<{ category: Category; articles: Article[] }>;
  videos: Article[];
  photos: Article[];
  mostRead: Article[];
  picks: Article[];
  sponsored: Article[];
  leaderboard: { label: { en: string; km: string }; sponsor: string } | undefined;
  sidebar: { label: { en: string; km: string }; sponsor: string } | undefined;
  inContent: { label: { en: string; km: string }; sponsor: string } | undefined;
}

/**
 * Everything the homepage needs. Uses the optimized `/homepage` endpoint
 * when available (one request, Redis-cached) and falls back to the mock
 * layer when the API is disabled or unreachable.
 */
export async function loadHomepage(): Promise<HomepageData> {
  if (!isMockMode()) {
    try {
      const payload = await getHomepage();
      registerCategories(payload.sections.map((s) => s.category));
      return {
        breaking: payload.breaking,
        featured: payload.hero,
        latest: payload.latest,
        sections: payload.sections,
        videos: payload.videos,
        photos: payload.photos,
        mostRead: payload.mostRead,
        picks: payload.picks,
        sponsored: payload.sponsored,
        leaderboard: payload.ads.leaderboard?.[0] ? { label: payload.ads.leaderboard[0].label, sponsor: payload.ads.leaderboard[0].sponsor } : undefined,
        sidebar: payload.ads.sidebar?.[0] ? { label: payload.ads.sidebar[0].label, sponsor: payload.ads.sidebar[0].sponsor } : undefined,
        inContent: payload.ads["in-content"]?.[0] ? { label: payload.ads["in-content"][0].label, sponsor: payload.ads["in-content"][0].sponsor } : undefined,
      };
    } catch {
      // Fall through to the per-request parallel fetch (then mock fallbacks).
    }
  }

  const [breaking, featured, latest, sections, videos, photos, mostRead, picks, sponsored, leaderboard, sidebar, inContent] =
    await Promise.all([
      fetchBreakingNews(),
      fetchFeatured(),
      fetchLatest(16),
      fetchHomeSections(),
      fetchVideoStories(),
      fetchPhotoStories(),
      fetchTrending(5),
      fetchEditorsPicks(),
      fetchSponsoredArticles(),
      fetchLeaderboardAd(),
      fetchSidebarAd(),
      fetchInContentAd(),
    ]);
  return { breaking, featured, latest, sections, videos, photos, mostRead, picks, sponsored, leaderboard, sidebar, inContent };
}

export { API_ENABLED };
export { qs };
