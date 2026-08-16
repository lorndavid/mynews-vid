import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { SearchBox } from "@/components/search/search-box";
import { SearchFilters } from "@/components/search/search-filters";
import { SearchResults } from "@/components/search/search-results";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { fetchCategories } from "@/lib/api/data";
import { resolveLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { staticPageMetadata } from "@/lib/seo";
import type { SearchFilters as Filters } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata("Search", t(locale, "search.placeholder"), `/${locale}/search`, locale);
}

function ResultsSkeleton() {
  return (
    <div className="space-y-7" aria-hidden="true">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex gap-5">
          <Skeleton className="h-28 w-40 shrink-0" />
          <div className="flex-1 space-y-2.5">
            <Skeleton className="h-3 w-24" />
            <SkeletonText lines={2} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const locale = resolveLocale((await params).locale);
  const sp = await searchParams;

  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const q = (first(sp.q) ?? "").trim();
  const categoryRaw = first(sp.category) ?? "";
  const categories = await fetchCategories();
  const category = categories.some((c) => c.slug === categoryRaw) ? categoryRaw : undefined;
  const sort = first(sp.sort) === "newest" ? "newest" : "relevance";
  const timeframeRaw = first(sp.timeframe) ?? "";
  const timeframe = ["day", "week", "month"].includes(timeframeRaw)
    ? (timeframeRaw as Filters["timeframe"])
    : undefined;
  const page = Math.max(1, Number(first(sp.page)) || 1);

  const filters: Filters = { q, category, sort, timeframe };

  return (
    <Container className="py-8 sm:py-10">
      <header className="max-w-3xl">
        <h1 className="text-h1">Search</h1>
        <div className="mt-4">
          <SearchBox locale={locale} autoFocus />
        </div>
      </header>

      <div className="mt-6 border-y border-line py-4">
        <SearchFilters locale={locale} />
      </div>

      <div className="mt-8">
        <Suspense fallback={<ResultsSkeleton />}>
          <SearchResults filters={filters} page={page} locale={locale} />
        </Suspense>
      </div>
    </Container>
  );
}
