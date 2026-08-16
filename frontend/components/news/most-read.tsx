import Link from "next/link";
import { SectionHeading } from "../ui/section-heading";
import { t } from "@/lib/i18n";
import { articleHref } from "@/lib/links";
import { formatFeedTime } from "@/lib/dates";
import type { Article, Locale } from "@/lib/types";

/**
 * Most Read — full-width ranking. Oversized serif numerals carry the
 * hierarchy (01–05); each story is a headline + timestamp. Renders as a
 * 5-column grid on desktop, stacking to two columns on tablet and one on
 * mobile.
 */
export function MostRead({ articles, locale }: { articles: Article[]; locale: Locale }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label={t(locale, "mostRead.title")}>
      <SectionHeading title={t(locale, "mostRead.title")} subtitle={t(locale, "mostRead.subtitle")} />
      <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
        {articles.slice(0, 5).map((article, i) => (
          <li key={article.slug} className="group flex gap-4 border-t border-line pt-4 lg:flex-col lg:gap-0 lg:border-t-0 lg:pt-0">
            <span
              aria-hidden="true"
              className="font-serif text-5xl font-bold leading-none text-line-strong transition-colors group-hover:text-accent lg:text-6xl"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 lg:mt-3">
              <h3 className="text-body font-semibold leading-snug text-ink">
                <Link href={articleHref(locale, article.slug)} className="transition-colors hover:text-accent">
                  {article.title[locale]}
                </Link>
              </h3>
              <time dateTime={article.publishedAt} className="mt-1.5 block text-caption text-faint">
                {formatFeedTime(article.publishedAt, locale)}
              </time>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
