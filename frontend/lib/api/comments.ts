import { api, apiFetchEnvelope } from "./client";

export interface PublicComment {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface CommentListResult {
  items: PublicComment[];
  total: number;
}

/** Approved comments for an article (public). */
export async function getArticleComments(articleId: string, page = 1, pageSize = 50): Promise<CommentListResult> {
  const { data, meta } = await apiFetchEnvelope<PublicComment[]>(
    `/comments?articleId=${encodeURIComponent(articleId)}&page=${page}&pageSize=${pageSize}`,
  );
  return { items: data, total: meta?.total ?? data.length };
}

/** Submit a comment — queued for moderation (public). */
export function submitComment(input: {
  articleId: string;
  authorName: string;
  authorEmail: string;
  content: string;
}): Promise<{ id: string; status: string }> {
  return api.post<{ id: string; status: string }>("/comments", input);
}
