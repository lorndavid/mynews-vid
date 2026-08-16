import { api } from "./client";
import type { Category } from "../types";

export function getCategories(): Promise<Category[]> {
  return api.get<Category[]>("/categories");
}

export function getCategoryBySlug(slug: string): Promise<Category> {
  return api.get<Category>(`/categories/${encodeURIComponent(slug)}`);
}
