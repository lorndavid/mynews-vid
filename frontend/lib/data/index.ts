import type {
  Article,
  Author,
  BreakingItem,
  Category,
  Paginated,
  SearchFilters,
} from "../types";
import { cambodiaArticles } from "./articles-cambodia";
import { businessArticles, technologyArticles } from "./articles-business-tech";
import { sportsArticles, entertainmentArticles, lifestyleArticles, worldArticles, opinionArticles, sponsoredArticles } from "./articles-more";
import { storyArticles } from "./articles-stories";
import { categories, getCategory, subcategoriesByParent, topLevelCategories, topLevelOf } from "./categories";
import { authors, getAuthor } from "./authors";
import { getTag, tags } from "./tags";
import { adBySlot, getSponsor, sponsors } from "./sponsors";
import { breakingItems } from "./breaking";

/**
 * Data access layer.
 *
 * Everything below returns plain mock data; the function signatures mirror
 * what a future REST/GraphQL API would expose, so pages never change when
 * the data source does.
 */

export const allArticles: Article[] = [
  ...cambodiaArticles,
  ...businessArticles,
  ...technologyArticles,
  ...sportsArticles,
  ...entertainmentArticles,
  ...lifestyleArticles,
  ...worldArticles,
  ...opinionArticles,
  ...sponsoredArticles,
  ...storyArticles,
];

export {
  categories,
  topLevelCategories,
  subcategoriesByParent,
  authors,
  tags,
  sponsors,
  adBySlot,
  breakingItems,
  getCategory,
  getAuthor,
  getTag,
  getSponsor,
  topLevelOf,
};

export const articleBySlug = new Map(allArticles.map((a) => [a.slug, a]));

export function getArticle(slug: string): Article | undefined {
  return articleBySlug.get(slug);
}

const byNewest = (a: Article, b: Article) =>
  new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

/** Articles in a category (top-level sections include their subcategories). */
export function articlesInCategory(categorySlug: string, excludeSlug?: string): Article[] {
  const category = getCategory(categorySlug);
  if (!category) return [];
  const slugs = new Set<string>([categorySlug]);
  if (!category.parent) {
    for (const c of categories) {
      if (c.parent === categorySlug) slugs.add(c.slug);
    }
  }
  return allArticles.filter(
    (a) => slugs.has(a.category) && a.slug !== excludeSlug,
  );
}

export function getLatest(limit = 12, excludeSlug?: string): Article[] {
  return allArticles
    .filter((a) => a.slug !== excludeSlug)
    .sort(byNewest)
    .slice(0, limit);
}

/** Hero/featured stories for the homepage. */
export function getFeatured(): Article[] {
  return allArticles.filter((a) => a.isFeatured).sort(byNewest);
}

export function getEditorsPicks(): Article[] {
  return allArticles.filter((a) => a.isEditorsPick).sort(byNewest);
}

export function getTrending(limit = 5): Article[] {
  // Most-read, with recency nudging recent stories up for variety.
  const now = Date.now();
  return [...allArticles]
    .sort((a, b) => {
      const aScore = a.views * (1 + (now - new Date(a.publishedAt).getTime()) / (1000 * 60 * 60 * 24 * 365) * 0.05);
      const bScore = b.views * (1 + (now - new Date(b.publishedAt).getTime()) / (1000 * 60 * 60 * 24 * 365) * 0.05);
      return bScore - aScore;
    })
    .slice(0, limit);
}

export function getVideoStories(): Article[] {
  return allArticles.filter((a) => a.type === "video").sort(byNewest);
}

export function getPhotoStories(): Article[] {
  return allArticles.filter((a) => a.type === "photo").sort(byNewest);
}

export function getSponsoredArticles(): Article[] {
  return allArticles.filter((a) => a.type === "sponsored");
}

/** Stories for the homepage "category sections" in display order. */
export function getHomeSections(): Array<{ category: Category; articles: Article[] }> {
  const sectionSlugs = ["cambodia", "business", "technology", "sports", "entertainment", "lifestyle"];
  return sectionSlugs
    .map((slug) => getCategory(slug))
    .filter((c): c is Category => Boolean(c))
    .map((category) => ({
      category,
      articles: articlesInCategory(category.slug).sort(byNewest).slice(0, 6),
    }));
}

export function getArticlesByAuthor(authorSlug: string): Article[] {
  return allArticles.filter((a) => a.author === authorSlug).sort(byNewest);
}

export function articleCountForAuthor(authorSlug: string): number {
  return allArticles.filter((a) => a.author === authorSlug).length;
}

/**
 * Related articles: same category first, then shared tags, then newest.
 * Ready to be swapped for a recommendation API later.
 */
export function getRelated(article: Article, limit = 3): Article[] {
  const score = (other: Article): number => {
    let s = 0;
    if (other.category === article.category) s += 4;
    const sharedTags = other.tags.filter((t) => article.tags.includes(t)).length;
    s += sharedTags * 2;
    if (other.author === article.author) s += 1;
    return s;
  };
  return allArticles
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({ a, s: score(a) }))
    .filter(({ s }) => s > 0)
    .sort((x, y) => y.s - x.s || byNewest(x.a, y.a))
    .slice(0, limit)
    .map(({ a }) => a);
}

/* ------------------------------------------------------------------ */
/*  Search                                                             */
/* ------------------------------------------------------------------ */

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function tokenize(text: string): string[] {
  return normalize(text).split(/\s+/).filter(Boolean);
}

/** Relevance: matches in title/excerpt/body, weighted by field & position. */
function relevance(article: Article, queryTokens: string[]): number {
  let score = 0;
  const haystacks: Array<[string, number]> = [
    [normalize(article.title.en), 6],
    [normalize(article.title.km), 6],
    [normalize(article.excerpt.en), 3],
    [normalize(article.excerpt.km), 3],
    [normalize(article.content.map((b) => ("text" in b ? b.text.en : "")).join(" ")), 1],
    [normalize(article.tags.join(" ")), 2],
  ];
  for (const [haystack, weight] of haystacks) {
    for (const token of queryTokens) {
      if (haystack.includes(token)) score += weight;
    }
    // phrase bonus
    if (queryTokens.length > 1 && queryTokens.every((t) => haystack.includes(t))) {
      score += weight;
    }
  }
  return score;
}

function inTimeframe(article: Article, timeframe: SearchFilters["timeframe"]): boolean {
  if (!timeframe || timeframe === "all") return true;
  const days = { day: 1, week: 7, month: 30 }[timeframe];
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  return new Date(article.publishedAt).getTime() >= cutoff;
}

export function searchArticles(filters: SearchFilters, page = 1, pageSize = 10): Paginated<Article> {
  const q = filters.q.trim();
  const tokens = tokenize(q);
  let results: Article[] = [];

  if (tokens.length === 0) {
    results = allArticles;
  } else {
    results = allArticles
      .map((a) => ({ a, score: relevance(a, tokens) }))
      .filter(({ score }) => score > 0)
      .sort((x, y) => y.score - x.score)
      .map(({ a }) => a);
  }

  if (filters.category) {
    const cat = getCategory(filters.category);
    if (cat) {
      const slugSet = new Set<string>([cat.slug, ...categories.filter((c) => c.parent === cat.slug).map((c) => c.slug)]);
      results = results.filter((a) => slugSet.has(a.category));
    }
  }

  results = results.filter((a) => inTimeframe(a, filters.timeframe));

  if (filters.sort === "newest" || tokens.length === 0) {
    results = [...results].sort(byNewest);
  }

  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: results.slice(start, start + pageSize),
    total,
    page: safePage,
    pageSize,
    totalPages,
  };
}

/* ------------------------------------------------------------------ */
/*  Pagination helper                                                  */
/* ------------------------------------------------------------------ */

export function paginate<T>(items: T[], page = 1, pageSize = 12): Paginated<T> {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), total, page: safePage, pageSize, totalPages };
}

export type { Article, Author, BreakingItem, Category, SearchFilters };
