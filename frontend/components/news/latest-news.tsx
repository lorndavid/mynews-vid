"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CategoryBadge } from "../ui/category-badge";
import { Button } from "../ui/button";
import { formatFeedTime } from "@/lib/dates";
import { t } from "@/lib/i18n";
import { articleHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

const PAGE = 8;

/**
 * Highly scannable latest-news timeline: a time column with a connecting
 * vertical rule, then headline + category per row. `Load more` reveals the
 * next page — swap for API pagination later.
 */
export function LatestNews({ articles, locale }: { articles: Article[]; locale: Locale }) {
  const [visible, setVisible] = useState(PAGE);
  const shown = articles.slice(0, visible);
  const hasMore = visible < articles.length;

  return (
    <section aria-label={t(locale, "latest.title")}>
      <ol className="relative">
        {shown.map((article, i) => {
          const isLast = i === shown.length - 1;
          return (
            <li key={article.slug} className="group relative flex gap-4 pb-5 sm:gap-5 last:pb-0">
              {/* Timeline marker + rule */}
              <div className="flex w-16 shrink-0 flex-col items-end sm:w-20" aria-hidden="true">
                <time
                  dateTime={article.publishedAt}
                  className="font-mono text-[0.8125rem] font-medium text-muted tabular-nums sm:text-caption"
                >
                  {formatFeedTime(article.publishedAt, locale)}
                </time>
                <span className="mt-2 block size-1.5 rounded-full bg-line-strong transition-colors group-hover:bg-accent" />
              </div>
              <div className="relative min-w-0 flex-1">
                {!isLast && (
                  <span
                    className="absolute top-2 bottom-0 left-0 w-px bg-line"
                    aria-hidden="true"
                  />
                )}
                <div className="pl-4 sm:pl-5">
                  <h3 className="text-base font-semibold leading-snug text-ink">
                    <Link href={articleHref(locale, article.slug)} className="transition-colors group-hover:text-accent">
                      {article.title[locale]}
                    </Link>
                  </h3>
                  <div className="mt-1">
                    <CategoryBadge categorySlug={article.category} locale={locale} className="!text-[0.6875rem]" />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {hasMore && (
        <div className="mt-6 flex justify-center border-t border-line pt-5">
          <Button
            variant="outline"
            onClick={() => setVisible((v) => v + PAGE)}
            aria-label={t(locale, "latest.loadMore")}
          >
            {t(locale, "latest.loadMore")}
            <ChevronDown className="size-4" aria-hidden="true" />
          </Button>
        </div>
      )}
    </section>
  );
}
