import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/news/article-card";
import { RelatedArticles } from "@/components/news/related-articles";
import { TrendingNews } from "@/components/news/trending-news";
import { NewsletterSignup } from "@/components/news/newsletter-signup";
import { ArticleImage } from "@/components/ui/article-image";
import { CategoryBadge } from "@/components/ui/category-badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAuthor } from "@/lib/data";
import { t } from "@/lib/i18n";
import { articleHref, authorHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

export function ArticleRecommendations({
  article,
  related,
  moreFromAuthor,
  mostRead,
  locale,
}: {
  article: Article;
  related: Article[];
  moreFromAuthor: Article[];
  mostRead: Article[];
  locale: Locale;
}) {
  const author = getAuthor(article.author);
  const authorMore = moreFromAuthor.filter((a) => a.slug !== article.slug);
  const readNext = related[0] ?? authorMore[0];

  return (
    <div className="mx-auto mt-14 w-full max-w-[1240px] space-y-14">
      {related.length > 0 && <RelatedArticles articles={related} locale={locale} />}

      {author && authorMore.length > 0 && (
        <section aria-label={t(locale, "moreFromAuthor")}>
          <SectionHeading title={t(locale, "moreFromAuthor")} href={authorHref(locale, author.slug)} hrefLabel={author.name} />
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {authorMore.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} article={a} locale={locale} variant="compact" />
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
        <div className="lg:col-span-2">
          <NewsletterSignup locale={locale} />
        </div>
        <TrendingNews
          articles={mostRead}
          locale={locale}
          title={t(locale, "mostRead.title")}
          className="lg:col-span-1"
        />
      </div>

      {readNext && (
        <section aria-label={t(locale, "readNext.title")} className="border-t border-line pt-8">
          <p className="text-kicker mb-4 font-semibold tracking-[0.16em] text-accent uppercase">{t(locale, "readNext.title")}</p>
          <Link
            href={articleHref(locale, readNext.slug)}
            className="group grid gap-5 sm:grid-cols-[300px_1fr] sm:items-center"
          >
            <div className="overflow-hidden rounded-sm">
              {readNext.featuredImage ? (
                <ArticleImage
                  image={readNext.featuredImage}
                  alt={readNext.featuredImage.alt[locale]}
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="aspect-[16/9] transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="aspect-[16/9] bg-line/40" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0">
              <CategoryBadge categorySlug={readNext.category} locale={locale} as="span" />
              <h2 className="text-h2 mt-2 text-ink transition-colors group-hover:text-accent">{readNext.title[locale]}</h2>
              <p className="mt-2 text-body-sm text-muted line-clamp-2">{readNext.excerpt[locale]}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-caption font-semibold text-accent">
                {t(locale, "readMore")}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </section>
      )}
    </div>
  );
}
