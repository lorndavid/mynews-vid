import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { ArticleImage } from "@/components/ui/article-image";
import { ArticleHeader } from "@/components/article/article-header";
import { ArticleBody } from "@/components/article/article-body";
import { ArticleComments } from "@/components/article/article-comments";
import { ViewTracker } from "@/components/article/view-tracker";
import { ShareRail } from "@/components/article/share-rail";
import { ReadingProgress } from "@/components/article/reading-progress";
import { ArticleRecommendations } from "@/components/article/article-recommendations";
import { JsonLd } from "@/components/seo/json-ld";
import {
  fetchArticle,
  fetchAuthor,
  fetchCategory,
  fetchInContentAd,
  fetchMostRead,
  fetchRelated,
  ensureTaxonomy,
} from "@/lib/api/data";
import { getArticlesByAuthor } from "@/lib/api/articles";
import { resolveLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { articleJsonLd, articleMetadata, breadcrumbJsonLd } from "@/lib/seo";

// Backend slugs are not known at build time — render on demand (fresh news).
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: localeRaw, slug } = await params;
  const article = await fetchArticle(slug);
  if (!article) return {};
  return articleMetadata(article, resolveLocale(localeRaw));
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: localeRaw, slug } = await params;
  const locale = resolveLocale(localeRaw);

  const [article] = await Promise.all([fetchArticle(slug), ensureTaxonomy()]);
  if (!article) notFound();

  const [related, moreFromAuthor, mostRead, inContentAd, category, author] = await Promise.all([
    fetchRelated(article, 3),
    article.author ? getArticlesByAuthor(article.author, 4) : Promise.resolve([]),
    fetchMostRead("week", 5),
    fetchInContentAd(),
    article.category ? fetchCategory(article.category) : Promise.resolve(undefined),
    article.author ? fetchAuthor(article.author) : Promise.resolve(undefined),
  ]);

  const crumbs = [{ name: category?.name[locale] ?? "", item: category ? `/${category.parent ?? category.slug}` : undefined }, { name: article.title[locale] }];

  const heroImage = article.featuredImage;

  return (
    <Container wide className="relative">
      <ViewTracker articleId={article.id} />
      <ReadingProgress />
      <ShareRail locale={locale} title={article.title[locale]} />

      <div className="pt-8 sm:pt-10">
        <ArticleHeader article={article} locale={locale} />

        {heroImage ? (
          <figure className="mx-auto mt-8 w-full max-w-[860px]">
            <ArticleImage
              image={heroImage}
              alt={heroImage.alt[locale]}
              priority
              sizes="(max-width: 900px) 100vw, 860px"
              className="rounded-sm shadow-card"
            />
            {(heroImage.caption || heroImage.credit) && (
              <figcaption className="mt-2 text-caption text-faint">
                {heroImage.caption?.[locale]}
                {heroImage.caption && heroImage.credit ? " · " : ""}
                {heroImage.credit && (
                  <span>
                    {t(locale, "image.credit")}: {heroImage.credit[locale]}
                  </span>
                )}
              </figcaption>
            )}
          </figure>
        ) : (
          <div className="mx-auto mt-8 aspect-[16/9] w-full max-w-[860px] bg-line/40" aria-hidden="true" />
        )}

        <div className="mt-10">
          <ArticleBody
            article={article}
            locale={locale}
            inContentAd={inContentAd ? { label: inContentAd.label[locale], sponsorSlug: inContentAd.sponsor, ad: inContentAd } : undefined}
          />
        </div>

        <ArticleComments articleId={article.id} locale={locale} />

        <ArticleRecommendations
          article={article}
          related={related}
          moreFromAuthor={moreFromAuthor}
          mostRead={mostRead}
          locale={locale}
        />
      </div>

      <JsonLd data={articleJsonLd(article, locale)} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t(locale, "breadcrumb.home"), item: "/" },
          ...crumbs.filter((c) => c.name),
        ])}
      />
    </Container>
  );
}
