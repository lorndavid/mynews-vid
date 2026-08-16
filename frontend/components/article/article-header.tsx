import { Breadcrumbs, type Crumb } from "@/components/navigation/breadcrumbs";
import { CategoryBadge } from "@/components/ui/category-badge";
import { ArticleMeta } from "./article-meta";
import { getCategory } from "@/lib/data";
import { categoryHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

export function ArticleHeader({ article, locale }: { article: Article; locale: Locale }) {
  const category = getCategory(article.category);
  const crumbs: Crumb[] = [];

  if (category) {
    if (category.parent) {
      const parent = getCategory(category.parent);
      if (parent) crumbs.push({ label: parent.name[locale], href: categoryHref(locale, parent.slug) });
      crumbs.push({ label: category.name[locale], href: categoryHref(locale, category.slug) });
    } else {
      crumbs.push({ label: category.name[locale], href: categoryHref(locale, category.slug) });
    }
  }
  crumbs.push({ label: article.title[locale] });

  return (
    <header className="mx-auto w-full max-w-[760px]">
      <Breadcrumbs items={crumbs} locale={locale} className="mb-5" />
      <CategoryBadge categorySlug={article.category} locale={locale} />
      <h1 className="text-headline mt-3">{article.title[locale]}</h1>
      <p className="text-body-lg mt-4 text-ink-soft">{article.excerpt[locale]}</p>
      <ArticleMeta article={article} locale={locale} />
    </header>
  );
}
