import Link from "next/link";
import { ArticleCard } from "./article-card";
import { StoryRail } from "./story-rail";
import { SectionHeading } from "../ui/section-heading";
import { t } from "@/lib/i18n";
import { articleHref, categoryHref } from "@/lib/links";
import type { Article, Category, Locale } from "@/lib/types";

/**
 * Homepage category section. Each category declares a layout so sections
 * never look identical:
 *  - lead-list:      one large horizontal feature + compact list
 *  - headline-grid:  large headline story + uniform card grid below
 *  - grid-3:         uniform card grid
 *  - rail:           horizontal scroll-snap rail
 *  - split:          lead left, compact stack right
 *  - main-list:      main story + numbered compact list
 *  - compact-grid:   two-column horizontal cards
 * The category description renders as the editorial subtitle.
 */
export function CategorySection({
  category,
  articles,
  locale,
}: {
  category: Category;
  articles: Article[];
  locale: Locale;
}) {
  if (articles.length === 0) return null;
  const layout = category.layout ?? "grid-3";
  const href = categoryHref(locale, category.slug);

  const section = (
    <section aria-label={category.name[locale]} className="scroll-mt-24">
      <SectionHeading
        title={category.name[locale]}
        subtitle={category.description?.[locale]}
        href={href}
        hrefLabel={t(locale, "viewAll")}
      />

      {layout === "lead-list" && (
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ArticleCard article={articles[0]} locale={locale} variant="horizontal" sizes="(max-width: 768px) 100vw, 40vw" />
          </div>
          <div className="space-y-4 lg:col-span-5">
            {articles.slice(1, 4).map((a) => (
              <ArticleCard key={a.slug} article={a} locale={locale} variant="compact" />
            ))}
          </div>
        </div>
      )}

      {layout === "headline-grid" && (
        <div>
          <div className="border-b border-line pb-5">
            <ArticleCard article={articles[0]} locale={locale} variant="horizontal" showExcerpt sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div className="mt-5 grid gap-x-5 gap-y-6 sm:grid-cols-3">
            {articles.slice(1, 4).map((a) => (
              <ArticleCard key={a.slug} article={a} locale={locale} showExcerpt={false} sizes="(max-width: 768px) 100vw, 33vw" />
            ))}
          </div>
        </div>
      )}

      {layout === "grid-3" && (
        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.slice(0, 4).map((a) => (
            <ArticleCard key={a.slug} article={a} locale={locale} showExcerpt={false} sizes="(max-width: 768px) 100vw, 25vw" />
          ))}
        </div>
      )}

      {layout === "rail" && (
        <StoryRail ariaLabel={category.name[locale]} className="-mt-1">
          {articles.slice(0, 6).map((a) => (
            <div key={a.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[30%] xl:w-[23.5%]">
              <ArticleCard
                article={a}
                locale={locale}
                showExcerpt={false}
                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 30vw"
              />
            </div>
          ))}
        </StoryRail>
      )}

      {layout === "split" && (
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-4 lg:col-span-7">
            <ArticleCard article={articles[0]} locale={locale} variant="horizontal" sizes="(max-width: 768px) 100vw, 40vw" />
            <ArticleCard article={articles[1]} locale={locale} variant="horizontal" sizes="(max-width: 768px) 100vw, 40vw" />
          </div>
          <div className="space-y-4 lg:col-span-5">
            {articles.slice(2, 4).map((a) => (
              <ArticleCard key={a.slug} article={a} locale={locale} variant="compact" />
            ))}
          </div>
        </div>
      )}

      {layout === "main-list" && (
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <ArticleCard article={articles[0]} locale={locale} variant="horizontal" sizes="(max-width: 768px) 100vw, 40vw" />
          </div>
          <ol className="space-y-4 border-l border-line pl-5 lg:col-span-5">
            {articles.slice(1, 5).map((a, i) => (
              <li key={a.slug} className="group flex gap-3.5">
                <span
                  aria-hidden="true"
                  className="font-serif text-2xl font-bold leading-none text-line-strong transition-colors group-hover:text-accent"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[0.95rem] font-semibold leading-snug text-ink">
                    <Link
                      href={articleHref(locale, a.slug)}
                      className="transition-colors group-hover:text-accent"
                    >
                      {a.title[locale]}
                    </Link>
                  </h3>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {layout === "compact-grid" && (
        <div className="grid gap-x-5 gap-y-5 md:grid-cols-2">
          {articles.slice(0, 4).map((a) => (
            <ArticleCard key={a.slug} article={a} locale={locale} variant="horizontal" sizes="(max-width: 768px) 100vw, 50vw" />
          ))}
        </div>
      )}
    </section>
  );

  return section;
}
