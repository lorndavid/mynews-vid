import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageView } from "@/components/category/category-page-view";
import { fetchCategory, fetchCategoryPage, fetchCategories, ensureTaxonomy } from "@/lib/api/data";
import { resolveLocale } from "@/lib/locale";
import { categoryMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; section: string; page: string }> }): Promise<Metadata> {
  const { locale: localeRaw, section: slug } = await params;
  const category = await fetchCategory(slug);
  if (!category || category.parent) return {};
  return categoryMetadata(category, resolveLocale(localeRaw));
}

export default async function SectionPagePage({ params }: { params: Promise<{ locale: string; section: string; page: string }> }) {
  const { locale: localeRaw, section: slug, page: pageRaw } = await params;
  const locale = resolveLocale(localeRaw);

  const [category, allCategories] = await Promise.all([fetchCategory(slug), fetchCategories(), ensureTaxonomy()]);
  if (!category || category.parent) notFound();

  const page = Math.max(1, Number(pageRaw) || 1);
  if (page <= 1) notFound();

  const data = await fetchCategoryPage(category.slug, page, 8);

  return <CategoryPageView section={category} category={category} data={data} locale={locale} categories={allCategories} />;
}
