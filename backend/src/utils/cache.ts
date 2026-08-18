import { redis } from "../config/db";

function ready(): boolean {
  return redis.status === "ready";
}

export async function cacheGet<T>(key: string): Promise<T | null> {
  if (!ready()) return null;
  try {
    const raw = await redis.get(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function cacheSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  if (!ready()) return;
  try {
    await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
  } catch {
    /* cache is best-effort */
  }
}

export async function cacheDel(...keys: string[]): Promise<void> {
  if (!ready() || keys.length === 0) return;
  try {
    await redis.del(keys);
  } catch {
    /* best-effort */
  }
}

/** Invalidate every key matching a pattern (SCAN-based, safe for production). */
export async function cacheDelPattern(pattern: string): Promise<void> {
  if (!ready()) return;
  try {
    const stream = redis.scanStream({ match: pattern, count: 100 });
    const keys: string[] = [];
    for await (const batch of stream) keys.push(...(batch as string[]));
    if (keys.length > 0) await redis.del(keys);
  } catch {
    /* best-effort */
  }
}

export const cacheKeys = {
  latest: (locale: string, limit: number) => `latest:${locale}:${limit}`,
  featured: "featured",
  trending: "trending",
  mostRead: (period: string) => `most-read:${period}`,
  categories: "categories",
  category: (slug: string) => `category:${slug}`,
  tags: "tags",
  authors: "authors",
  author: (slug: string) => `author:${slug}`,
  article: (slug: string, locale: string) => `article:${slug}:${locale}`,
  breaking: "breaking-news",
  ads: (slot: string) => `ads:${slot}`,
  sponsored: "sponsored",
  settings: "site-settings",
  siteConfig: "site-config",
  ticker: "live-ticker",
  homepage: "homepage",
  viewKey: (id: string) => `views:${id}`,
  viewDayKey: (id: string, day: string) => `views:${id}:${day}`,
};
