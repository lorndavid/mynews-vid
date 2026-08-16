import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ArticleImage } from "@/components/ui/article-image";
import { ArticleHeader } from "@/components/article/article-header";
import { ArticleBody } from "@/components/article/article-body";
import { ArticleComments } from "@/components/article/article-comments";
import { ViewTracker } from "@/components/article/view-tracker";
import { ArticleRecommendations } from "@/components/article/article-recommendations";
import { ReadingProgress } from "@/components/article/reading-progress";
import { JsonLd } from "@/components/seo/json-ld";
import {
  fetchArticle,
  fetchAuthor,
  fetchCategory,
  fetchMostRead,
  fetchRelated,
  ensureTaxonomy,
} from "@/lib/api/data";
import { getArticlesByAuthor } from "@/lib/api/articles";
import { resolveLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { articleMetadata, articleJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: localeRaw, slug } = await params;
  const article = await fetchArticle(slug);
  if (!article || article.type !== "video") return {};
  return articleMetadata(article, resolveLocale(localeRaw));
}

function durationToIso(duration?: string): string {
  if (!duration) return "PT0M";
  const [m, s] = duration.split(":").map(Number);
  return `PT${m}M${s}S`;
}

export default async function VideoPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: localeRaw, slug } = await params;
  const locale = resolveLocale(localeRaw);

  const [article] = await Promise.all([fetchArticle(slug), ensureTaxonomy()]);
  if (!article || article.type !== "video") notFound();

  const [related, moreFromAuthor, mostRead, category, author] = await Promise.all([
    fetchRelated(article, 3),
    article.author ? getArticlesByAuthor(article.author, 4) : Promise.resolve([]),
    fetchMostRead("week", 5),
    article.category ? fetchCategory(article.category) : Promise.resolve(undefined),
    article.author ? fetchAuthor(article.author) : Promise.resolve(undefined),
  ]);

  const heroImage = article.featuredImage;

  return (
    <Container wide className="py-8 sm:py-10">
      <ViewTracker articleId={article.id} />
      <ReadingProgress />
      <ArticleHeader article={article} locale={locale} />

      <figure className="mx-auto mt-8 w-full max-w-[860px]">
        <div className="relative overflow-hidden rounded-sm shadow-card">
          {heroImage ? (
            <ArticleImage
              image={heroImage}
              alt={heroImage.alt[locale]}
              priority
              sizes="(max-width: 900px) 100vw, 860px"
            />
          ) : (
            <div className="aspect-[16/9] bg-line/40" aria-hidden="true" />
          )}
          <span className="absolute inset-0 flex items-center justify-center bg-ink/20">
            <span className="flex size-16 items-center justify-center rounded-full bg-paper/95 text-ink shadow-card sm:size-20">
              <Play className="ml-1 size-7 fill-current sm:size-8" aria-hidden="true" />
            </span>
          </span>
          {article.videoDuration && (
            <span className="absolute bottom-3 right-3 rounded-sm bg-ink/85 px-2 py-1 font-mono text-caption font-medium text-paper">
              {article.videoDuration}
            </span>
          )}
        </div>
        <figcaption className="mt-2 text-caption text-faint">
          {t(locale, "video.player")} · {t(locale, "ad.connectLater")}
        </figcaption>
      </figure>

      <div className="mt-10">
        <ArticleBody article={article} locale={locale} />
      </div>

      <ArticleComments articleId={article.id} locale={locale} />

      <ArticleRecommendations
        article={article}
        related={related}
        moreFromAuthor={moreFromAuthor}
        mostRead={mostRead}
        locale={locale}
      />

      <JsonLd data={articleJsonLd(article, locale)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: article.title[locale],
          description: article.excerpt[locale],
          thumbnailUrl: heroImage ? [heroImage.src] : undefined,
          uploadDate: article.publishedAt,
          duration: durationToIso(article.videoDuration),
        }}
      />
    </Container>
  );
}
