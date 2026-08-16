import { api } from "./client";
import type { Article } from "../types";

/** Trending articles — scored by recent views, engagement and recency decay. */
export function getTrendingArticles(limit = 6): Promise<Article[]> {
  return api.get<Article[]>(`/articles/trending?limit=${limit}`);
}

export function getMostReadArticles(period: "today" | "week" | "month" = "today", limit = 5): Promise<Article[]> {
  return api.get<Article[]>(`/articles/most-read?period=${period}&limit=${limit}`);
}
