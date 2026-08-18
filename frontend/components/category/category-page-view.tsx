import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Breadcrumbs, type Crumb } from "@/components/navigation/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArticleCard } from "@/components/news/article-card";
import { TrendingNews } from "@/components/news/trending-news";
import { NewsletterSignup } from "@/components/news/newsletter-signup";
import { Pagination } from "@/components/ui/pagination";
import { AdBanner } from "@/components/advertising/ad-banner";
import { JsonLd } from "@/components/seo/json-ld";
import type { CategoryPageData } from "@/lib/api/data";
import { t } from "@/lib/i18n";
import { categoryHref, categoryPageHref } from "@/lib/links";
import { collectionPageJsonLd } from "@/lib/seo";
import type { Category, Locale } from "@/lib/types";

/**
 * Editorial category landing page (top-level sections and subcategories
 * share this template): featured story, latest grid with pagination, and
 * a sidebar with most-read, an ad slot and the newsletter. Data comes from
 * the backend (via `fetchCategoryPage`) with a mock fallback.
 */
export function CategoryPageView({
  section,
  category,
  data,
  locale,
  categories,
}: {
  section: Category;
  category: Category;
  data: CategoryPageData;
  locale: Locale;
  /** Full category list (used to derive the subcategory chip bar). */
  categories: Category[];
}) {
  const { items, total, totalPages, current, mostRead, sidebarAd } = data;
  const featured = current === 1 ? items[0] : undefined;
  const rest = featured ? items.slice(1) : items;
  const subs = categories.filter((c) => c.parent === section.slug).sort((a, b) => a.order - b.order);
  const storyCount = total + (featured ? 1 : 0);

  const crumbs: Crumb[] = [{ label: section.name[locale], href: categoryHref(locale, section.slug) }];
  if (category.slug !== section.slug) {
    crumbs.push({ label: category.name[locale] });
  }

  const buildHref = (p: number) => categoryPageHref(locale, category.slug, p);

  return (
    <Container className="py-6 sm:py-8">
      <Breadcrumbs items={crumbs} locale={locale} className="mb-6" />

      <header className="border-b border-line pb-6">
        <h1 className="text-h1">{category.name[locale]}</h1>
        <p className="mt-2 max-w-2xl text-body text-muted">{category.description[locale]}</p>
        <p className="mt-2 text-caption text-faint">
          {storyCount} {t(locale, "category.stories")}
        </p>

        {subs.length > 0 && (
          <nav aria-label={category.name[locale]} className="no-scrollbar -mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1">
            <Link
              href={categoryHref(locale, section.slug)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-caption font-semibold transition-colors",
                category.slug === section.slug
                  ? "border-ink bg-ink text-paper dark:border-ink-soft dark:bg-ink-soft dark:text-paper"
                  : "border-line-strong text-ink-soft hover:border-ink hover:text-ink",
              )}
            >
              {t(locale, "filters.all")}
            </Link>
            {subs.map((sub) => (
              <Link
                key={sub.slug}
                href={categoryHref(locale, sub.slug)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-caption font-semibold transition-colors",
                  category.slug === sub.slug
                    ? "border-ink bg-ink text-paper dark:border-ink-soft dark:bg-ink-soft dark:text-paper"
                    : "border-line-strong text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                {sub.name[locale]}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-3 lg:gap-12">
        <div className="min-w-0 space-y-10 lg:col-span-2">
          {featured && (
            <section aria-label={t(locale, "category.featured")}>
              <ArticleCard article={featured} locale={locale} variant="hero" priority sizes="(max-width: 1024px) 100vw, 60vw" />
            </section>
          )}

          <section aria-label={t(locale, "category.latest")}>
            <SectionHeading title={t(locale, "category.latest")} />
            {rest.length > 0 ? (
              <>
                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                  {rest.map((a) => (
                    <ArticleCard key={a.slug} article={a} locale={locale} showExcerpt={false} sizes="(max-width: 768px) 100vw, 40vw" />
                  ))}
                </div>
                <Pagination page={current} totalPages={totalPages} buildHref={buildHref} locale={locale} className="mt-10" />
              </>
            ) : (
              <p className="text-body text-muted">{t(locale, "results.empty")}</p>
            )}
          </section>
        </div>

        <aside className="space-y-10 lg:col-span-1">
          <TrendingNews articles={mostRead} locale={locale} title={t(locale, "category.mostRead")} />
          {sidebarAd && (
            <AdBanner slot="sidebar" label={sidebarAd.label[locale]} sponsorSlug={sidebarAd.sponsor} locale={locale} ad={sidebarAd} />
          )}
          <NewsletterSignup locale={locale} />
        </aside>
      </div>

      <JsonLd data={collectionPageJsonLd(category, locale)} />
    </Container>
  );
}
