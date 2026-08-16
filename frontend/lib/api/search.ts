import { apiFetchEnvelope } from "./client";
import type { Article, SearchFilters } from "../types";

export interface SearchQuery {
  q: string;
  category?: string;
  tag?: string;
  author?: string;
  from?: string;
  to?: string;
  sort?: "relevance" | "newest" | "views";
  page?: number;
  pageSize?: number;
}

export interface SearchResult {
  items: Article[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export async function searchArticles(query: SearchQuery): Promise<SearchResult> {
  const params = new URLSearchParams(
    Object.entries(query).filter(([, v]) => v !== undefined && v !== ""),
  ).toString();
  const { data, meta } = await apiFetchEnvelope<Article[]>(`/search${params ? `?${params}` : ""}`);
  return {
    items: data,
    total: meta?.total ?? data.length,
    page: meta?.page ?? 1,
    pageSize: meta?.pageSize ?? data.length,
    totalPages: meta?.totalPages ?? Math.max(1, Math.ceil((meta?.total ?? data.length) / (meta?.pageSize ?? data.length))),
  };
}

/** Map the frontend's SearchFilters shape onto the public search endpoint. */
export function searchByFilters(filters: SearchFilters, page = 1, pageSize = 10): Promise<SearchResult> {
  return searchArticles({
    q: filters.q,
    category: filters.category,
    sort: filters.sort === "newest" ? "newest" : "relevance",
    page,
    pageSize,
  });
}
