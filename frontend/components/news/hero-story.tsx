import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard, Thumb } from "./article-card";
import { CategoryBadge } from "../ui/category-badge";
import { formatFeedTime } from "@/lib/dates";
import { t } from "@/lib/i18n";
import { articleHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

/**
 * Secondary story for the hero rail: compact card with thumbnail image,
 * category, headline and timestamp — supports the main story without
 * competing with it.
 */
function SecondaryStory({ article, locale }: { article: Article; locale: Locale }) {
  return (
    <article className="group grid grid-cols-[96px_1fr] items-center gap-4 py-4 first:pt-0 last:pb-0 sm:grid-cols-[128px_1fr]">
      <Link
        href={articleHref(locale, article.slug)}
        className="relative block overflow-hidden rounded-sm"
        aria-label={article.title[locale]}
      >
        <Thumb article={article} locale={locale} sizes="128px" />
      </Link>
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <CategoryBadge categorySlug={article.category} locale={locale} />
          <time dateTime={article.publishedAt} className="shrink-0 text-caption text-faint">
            {formatFeedTime(article.publishedAt, locale)}
          </time>
        </div>
        <h2 className="mt-1.5 text-h4 leading-snug">
          <Link href={articleHref(locale, article.slug)} className="transition-colors hover:text-accent">
            {article.title[locale]}
          </Link>
        </h2>
      </div>
    </article>
  );
}

/**
 * Homepage hero: one large featured story (dominant) with 2–3 secondary
 * stories carrying thumbnail images in a divided rail. Stacks to a single
 * column on mobile: main story first, then secondary.
 */
export function HeroStory({
  main,
  secondary,
  locale,
  viewAllHref,
  viewAllLabel,
}: {
  main: Article;
  secondary: Article[];
  locale: Locale;
  viewAllHref?: string;
  viewAllLabel?: string;
}) {
  return (
    <section aria-label="Top stories" className="border-b border-line pb-6">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="animate-rise min-w-0 lg:col-span-7">
          <ArticleCard
            article={main}
            locale={locale}
            variant="hero"
            priority
            eyebrow={t(locale, "hero.featured")}
            sizes="(max-width: 1024px) 100vw, 60vw"
            showReadingTime
          />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <div className="divide-y divide-line">
            {secondary.map((a, i) => (
              <div key={a.slug} className="animate-rise" style={{ animationDelay: `${120 + i * 90}ms` }}>
                <SecondaryStory article={a} locale={locale} />
              </div>
            ))}
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="group mt-4 inline-flex items-center gap-1.5 text-caption font-semibold text-accent hover:underline underline-offset-4"
            >
              {viewAllLabel}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
