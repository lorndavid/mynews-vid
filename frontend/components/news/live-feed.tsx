import Link from "next/link";
import { formatFeedTime } from "@/lib/dates";
import { articleHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

/**
 * Compact live-style feed for the homepage rail: time + headline per row.
 * The newest item carries a subtle "JUST IN" pulse (reduced-motion safe).
 */
export function LiveFeed({ articles, locale }: { articles: Article[]; locale: Locale }) {
  if (articles.length === 0) return null;

  return (
    <ol className="divide-y divide-line">
      {articles.slice(0, 6).map((article, i) => (
        <li key={article.slug} className="group flex items-baseline gap-3 py-2.5 first:pt-0 last:pb-0">
          <time
            dateTime={article.publishedAt}
            className="w-14 shrink-0 font-mono text-[0.75rem] font-medium text-muted tabular-nums"
          >
            {formatFeedTime(article.publishedAt, locale)}
          </time>
          <div className="min-w-0">
            <h3 className="text-[0.9rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
              <Link href={articleHref(locale, article.slug)} className="line-clamp-2">
                {article.title[locale]}
              </Link>
            </h3>
            {i === 0 && (
              <span
                aria-hidden="true"
                className="text-kicker mt-0.5 inline-flex items-center gap-1 font-semibold text-accent"
              >
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                </span>
                {locale === "km" ? "ទើបចេញផ្សាយ" : "Just in"}
              </span>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
