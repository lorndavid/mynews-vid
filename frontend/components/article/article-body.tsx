import { ArticleImage } from "@/components/ui/article-image";
import { AdBanner } from "@/components/advertising/ad-banner";
import { getTag } from "@/lib/data";
import { t } from "@/lib/i18n";
import { searchHref } from "@/lib/links";
import type { AdUnit, Article, ContentBlock, Locale } from "@/lib/types";

function Block({ block, locale }: { block: ContentBlock; locale: Locale }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text[locale]}</p>;
    case "heading":
      return <h2>{block.text[locale]}</h2>;
    case "quote":
      return (
        <blockquote>
          <p>{block.text[locale]}</p>
          {block.attribution && (
            <footer className="mt-2 font-sans text-caption font-semibold not-italic text-muted">
              — {block.attribution[locale]}
            </footer>
          )}
        </blockquote>
      );
    case "list":
      return (
        <ul>
          {block.items.map((item, i) => (
            <li key={i}>{item[locale]}</li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure className="my-8">
          <ArticleImage
            image={block.image}
            alt={block.image.alt[locale]}
            sizes="(max-width: 768px) 100vw, 760px"
            className="rounded-sm"
          />
          {(block.image.caption || block.image.credit) && (
            <figcaption className="mt-2 text-caption text-faint">
              {block.image.caption?.[locale]}
              {block.image.caption && block.image.credit ? " · " : ""}
              {block.image.credit && (
                <span>
                  {t(locale, "image.credit")}: {block.image.credit[locale]}
                </span>
              )}
            </figcaption>
          )}
        </figure>
      );
  }
}

/**
 * Article body: comfortable reading width, generous leading, minimal
 * distractions. One in-content ad appears near the midpoint.
 */
export function ArticleBody({
  article,
  locale,
  inContentAd,
}: {
  article: Article;
  locale: Locale;
  inContentAd?: { label: string; sponsorSlug: string; ad?: AdUnit | null };
}) {
  const blocks = article.content;
  const adIndex = inContentAd ? Math.min(blocks.length - 1, Math.max(2, Math.floor(blocks.length / 2))) : -1;

  return (
    <div lang={locale} className="prose-article mx-auto w-full max-w-[700px]">
      {blocks.map((block, i) => (
        <div key={i}>
          <Block block={block} locale={locale} />
          {inContentAd && i === adIndex && (
            <div className="my-10">
              <AdBanner slot="in-content" label={inContentAd.label} sponsorSlug={inContentAd.sponsorSlug} locale={locale} ad={inContentAd.ad} />
            </div>
          )}
        </div>
      ))}

      {article.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-5">
          {article.tags.map((slug) => {
            const tag = getTag(slug);
            if (!tag) return null;
            return (
              <a
                key={slug}
                href={searchHref(locale, { q: tag.name[locale] })}
                className="rounded-full border border-line-strong px-3 py-1 text-caption font-medium text-ink-soft transition-colors hover:border-accent hover:text-accent"
              >
                #{tag.name[locale]}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
