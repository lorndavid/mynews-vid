import { ArticleCard } from "@/components/news/article-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { buttonVariants } from "@/components/ui/button";
import { fetchSearch } from "@/lib/api/data";
import { t } from "@/lib/i18n";
import { searchHref } from "@/lib/links";
import Link from "next/link";
import type { Locale, SearchFilters } from "@/lib/types";

export async function SearchResults({
  filters,
  page,
  locale,
}: {
  filters: SearchFilters;
  page: number;
  locale: Locale;
}) {
  const { items, total, totalPages, page: current } = await fetchSearch(filters, page, 10);

  const buildHref = (p: number) => {
    const params: Record<string, string> = {};
    if (filters.q) params.q = filters.q;
    if (filters.category) params.category = filters.category;
    if (filters.sort && filters.sort !== "relevance") params.sort = filters.sort;
    if (filters.timeframe && filters.timeframe !== "all") params.timeframe = filters.timeframe;
    if (p > 1) params.page = String(p);
    return searchHref(locale, params);
  };

  return (
    <section aria-label={t(locale, "results.title")}>
      <p className="mb-6 text-body text-muted">
        {t(locale, "results.title")}{" "}
        <span className="font-serif font-bold text-ink">“{filters.q}”</span> — {total} {t(locale, "results.count")}
      </p>

      {items.length === 0 ? (
        <EmptyState
          title={t(locale, "results.empty")}
          description={t(locale, "results.emptyHint")}
          action={
            <Link href={searchHref(locale)} className={buttonVariants({ variant: "outline" })}>
              {t(locale, "filters.all")}
            </Link>
          }
        />
      ) : (
        <>
          <div className="space-y-7">
            {items.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                locale={locale}
                variant="horizontal"
                sizes="(max-width: 768px) 35vw, 240px"
              />
            ))}
          </div>
          <Pagination page={current} totalPages={totalPages} buildHref={buildHref} locale={locale} className="mt-10 justify-center" />
        </>
      )}
    </section>
  );
}
