import { api } from "./client";
import type { Author } from "../types";

export function getAuthors(): Promise<Author[]> {
  return api.get<Author[]>("/authors");
}

export function getAuthorBySlug(slug: string): Promise<Author> {
  return api.get<Author>(`/authors/${encodeURIComponent(slug)}`);
}
