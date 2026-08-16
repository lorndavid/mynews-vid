import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageView } from "@/components/category/category-page-view";
import { fetchCategory, fetchCategoryPage, fetchCategories, ensureTaxonomy } from "@/lib/api/data";
import { resolveLocale } from "@/lib/locale";
import { categoryMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; section: string; subcategory: string; page: string }>;
}): Promise<Metadata> {
  const { locale: localeRaw, section: sectionSlug, subcategory: subSlug } = await params;
  const sub = await fetchCategory(subSlug);
  if (!sub || sub.parent !== sectionSlug) return {};
  return categoryMetadata(sub, resolveLocale(localeRaw));
}

export default async function SubcategoryPagePage({
  params,
}: {
  params: Promise<{ locale: string; section: string; subcategory: string; page: string }>;
}) {
  const { locale: localeRaw, section: sectionSlug, subcategory: subSlug, page: pageRaw } = await params;
  const locale = resolveLocale(localeRaw);

  const [section, sub, allCategories] = await Promise.all([fetchCategory(sectionSlug), fetchCategory(subSlug), fetchCategories(), ensureTaxonomy()]);
  if (!section || section.parent || !sub || sub.parent !== sectionSlug) notFound();

  const page = Math.max(1, Number(pageRaw) || 1);
  if (page <= 1) notFound();

  const data = await fetchCategoryPage(sub.slug, page, 8);

  return <CategoryPageView section={section} category={sub} data={data} locale={locale} categories={allCategories} />;
}
