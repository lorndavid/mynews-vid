import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { ArticleShare } from "./article-share";
import { SaveButton } from "./save-button";
import { getAuthor } from "@/lib/data";
import { formatDate, toIso } from "@/lib/dates";
import { t } from "@/lib/i18n";
import { authorHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

/**
 * Byline + published/updated dates + reading time + share & save actions.
 * Structured-data-ready: uses ISO timestamps via <time dateTime>.
 */
export function ArticleMeta({ article, locale }: { article: Article; locale: Locale }) {
  const author = getAuthor(article.author);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
      <div className="flex items-center gap-3">
        {author && (
          <Link href={authorHref(locale, author.slug)} className="shrink-0" aria-label={author.name}>
            <Avatar seed={author.avatarSeed} name={author.name} className="size-11" />
          </Link>
        )}
        <div>
          {author && (
            <p className="text-body-sm font-semibold text-ink">
              {t(locale, "by")}{" "}
              <Link href={authorHref(locale, author.slug)} className="transition-colors hover:text-accent">
                {author.name}
              </Link>
            </p>
          )}
          <p className="mt-0.5 text-caption text-muted">
            {t(locale, "published")}{" "}
            <time dateTime={toIso(article.publishedAt)} className="font-medium text-ink-soft">
              {formatDate(article.publishedAt, locale)}
            </time>
            {article.updatedAt && (
              <>
                {" "}
                · {t(locale, "updated")}{" "}
                <time dateTime={toIso(article.updatedAt)} className="font-medium text-ink-soft">
                  {formatDate(article.updatedAt, locale)}
                </time>
              </>
            )}
            {" · "}
            <span>{article.readingTime} {t(locale, "minRead")}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <ArticleShare locale={locale} title={article.title[locale]} className="hidden sm:flex" />
        <SaveButton slug={article.slug} locale={locale} />
      </div>
    </div>
  );
}
