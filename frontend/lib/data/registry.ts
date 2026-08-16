import type { Author, Category, Sponsor, Tag } from "../types";

/**
 * Runtime entity registry.
 *
 * The public site's components resolve author/category/tag/sponsor names
 * synchronously by slug (e.g. `getAuthor(article.author)`). When articles
 * come from the backend those slugs may not exist in the mock dataset, so
 * API fetches register the entities they load here. Sync lookups check the
 * registry first and fall back to mock data — which keeps mock mode and
 * builds (no backend) working unchanged.
 */

const authorMap = new Map<string, Author>();
const categoryMap = new Map<string, Category>();
const tagMap = new Map<string, Tag>();
const sponsorMap = new Map<string, Sponsor>();

export function registerAuthor(author: Author): void {
  authorMap.set(author.slug, author);
}
export function registerAuthors(list: Author[]): void {
  for (const a of list) registerAuthor(a);
}
export function registerCategory(category: Category): void {
  categoryMap.set(category.slug, category);
}
export function registerCategories(list: Category[]): void {
  for (const c of list) registerCategory(c);
}
export function registerTag(tag: Tag): void {
  tagMap.set(tag.slug, tag);
}
export function registerTags(list: Tag[]): void {
  for (const t of list) registerTag(t);
}
export function registerSponsor(sponsor: Sponsor): void {
  sponsorMap.set(sponsor.slug, sponsor);
}
export function registerSponsors(list: Sponsor[]): void {
  for (const s of list) registerSponsor(s);
}

export const registeredAuthor = (slug: string): Author | undefined => authorMap.get(slug);
export const registeredCategory = (slug: string): Category | undefined => categoryMap.get(slug);
export const registeredTag = (slug: string): Tag | undefined => tagMap.get(slug);
export const registeredSponsor = (slug: string): Sponsor | undefined => sponsorMap.get(slug);
