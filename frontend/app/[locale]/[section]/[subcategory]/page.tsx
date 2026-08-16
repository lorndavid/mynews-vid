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
  params: Promise<{ locale: string; section: string; subcategory: string }>;
}): Promise<Metadata> {
  const { locale: localeRaw, section: sectionSlug, subcategory: subSlug } = await params;
  const sub = await fetchCategory(subSlug);
  if (!sub || sub.parent !== sectionSlug) return {};
  return categoryMetadata(sub, resolveLocale(localeRaw));
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ locale: string; section: string; subcategory: string }>;
}) {
  const { locale: localeRaw, section: sectionSlug, subcategory: subSlug } = await params;
  const locale = resolveLocale(localeRaw);

  const [section, sub, allCategories] = await Promise.all([fetchCategory(sectionSlug), fetchCategory(subSlug), fetchCategories(), ensureTaxonomy()]);
  if (!section || section.parent || !sub || sub.parent !== sectionSlug) notFound();

  const page = await fetchCategoryPage(sub.slug, 1, 8);

  return <CategoryPageView section={section} category={sub} data={page} locale={locale} categories={allCategories} />;
}
