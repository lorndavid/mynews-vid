import { apiFetch } from "./client";
import type { Article, BreakingItem, Category } from "../types";

export interface HomepagePayload {
  breaking: BreakingItem[];
  hero: Article[];
  latest: Article[];
  sections: Array<{ category: Category; articles: Article[] }>;
  videos: Article[];
  photos: Article[];
  mostRead: Article[];
  picks: Article[];
  trending: Article[];
  sponsored: Article[];
  ads: Record<string, Array<{ id: string; slot: string; sponsor: string; label: { en: string; km: string } }>>;
}

/** One optimized request that returns everything the homepage needs. */
export function getHomepage(): Promise<HomepagePayload> {
  return apiFetch<HomepagePayload>("/homepage");
}
