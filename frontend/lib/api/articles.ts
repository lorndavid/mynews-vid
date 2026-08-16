import { api, apiFetch, apiFetchEnvelope, qs } from "./client";
import type { Article } from "../types";

export interface ArticleListQuery {
  page?: number;
  pageSize?: number;
  category?: string;
  tag?: string;
  author?: string;
  type?: string;
  sort?: "newest" | "oldest" | "views";
}

export interface ArticleListResult {
  items: Article[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Public list endpoint returns the items array as `data` with pagination in
 * `meta` — normalize it into a stable result shape.
 */
export async function getArticles(query: ArticleListQuery = {}): Promise<ArticleListResult> {
  const { data, meta } = await apiFetchEnvelope<Article[]>(
    `/articles${qs(query as Record<string, string | number | boolean | undefined>)}`,
  );
  return {
    items: data,
    total: meta?.total ?? data.length,
    page: meta?.page ?? 1,
    pageSize: meta?.pageSize ?? data.length,
    totalPages: meta?.totalPages ?? Math.max(1, Math.ceil((meta?.total ?? data.length) / (meta?.pageSize ?? data.length))),
  };
}

/** Latest published articles (public). */
export function getLatestArticles(limit = 12, exclude?: string): Promise<Article[]> {
  return api.get<Article[]>(`/articles/latest${qs({ limit, exclude })}`);
}

export function getFeaturedArticles(): Promise<Article[]> {
  return api.get<Article[]>("/articles/featured");
}

export function getEditorsPicks(): Promise<Article[]> {
  return api.get<Article[]>("/articles/editors-picks");
}

export function getArticleBySlug(slug: string): Promise<Article> {
  return apiFetch<Article>(`/articles/${encodeURIComponent(slug)}`);
}

export function getRelatedArticles(id: string, limit = 3): Promise<Article[]> {
  return api.get<Article[]>(`/articles/related${qs({ id, limit })}`);
}

/** Articles by an author slug (public). */
export function getArticlesByAuthor(authorSlug: string, limit = 12): Promise<Article[]> {
  return api.get<Article[]>(`/articles${qs({ author: authorSlug, pageSize: limit, sort: "newest" })}`);
}

export function recordArticleView(id: string): Promise<{ ok: boolean }> {
  return api.post<{ ok: boolean }>(`/articles/${encodeURIComponent(id)}/view`);
}
