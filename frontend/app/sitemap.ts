import type { MetadataRoute } from "next";
import { fetchAuthors, fetchCategories, fetchLatest } from "@/lib/api/data";
import { SITE_URL } from "@/lib/site";

const LOCALES = ["km", "en"] as const;

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [articles, categories, authors] = await Promise.all([
    fetchLatest(200),
    fetchCategories(),
    fetchAuthors(),
  ]);

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.5 },
    { path: "/editorial-policy", priority: 0.5 },
    { path: "/contact", priority: 0.5 },
    { path: "/advertise", priority: 0.4 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
    { path: "/authors", priority: 0.6 },
    { path: "/search", priority: 0.3 },
    { path: "/saved", priority: 0.2 },
  ];

  return [
    ...LOCALES.flatMap((locale) =>
      staticRoutes.map(({ path, priority }) => ({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: now,
        changeFrequency: "daily" as const,
        priority,
      })),
    ),
    ...LOCALES.flatMap((locale) =>
      categories.map((c) => ({
        url: `${SITE_URL}/${locale}/${c.slug}`,
        lastModified: now,
        changeFrequency: "daily" as const,
        priority: c.parent ? 0.6 : 0.8,
      })),
    ),
    ...LOCALES.flatMap((locale) =>
      articles.map((a) => ({
        url: `${SITE_URL}/${locale}/article/${a.slug}`,
        lastModified: a.updatedAt ? new Date(a.updatedAt) : new Date(a.publishedAt),
        changeFrequency: "weekly" as const,
        priority: a.isFeatured ? 0.9 : 0.7,
      })),
    ),
    ...LOCALES.flatMap((locale) =>
      authors.map((author) => ({
        url: `${SITE_URL}/${locale}/authors/${author.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ),
  ];
}
