import Link from "next/link";
import { Images, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { ArticleImage } from "../ui/article-image";
import { CategoryBadge } from "../ui/category-badge";
import { Avatar } from "../ui/avatar";
import { getAuthor, getCategory, getSponsor } from "@/lib/data";
import { formatFeedTime } from "@/lib/dates";
import { t } from "@/lib/i18n";
import { articleHref } from "@/lib/links";
import { site } from "@/lib/site";
import type { Article, Locale } from "@/lib/types";

export type CardVariant = "standard" | "hero" | "horizontal" | "compact";

/** Overlay indicators for video / photo / sponsored / opinion content. */
function TypeOverlay({ article, locale }: { article: Article; locale: Locale }) {
  if (article.type === "video") {
    return (
      <>
        <span className="absolute inset-0 flex items-center justify-center bg-ink/10">
          <span className="flex size-12 items-center justify-center rounded-full bg-paper/95 text-ink shadow-card transition-transform group-hover:scale-105">
            <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
          </span>
        </span>
        <span className="absolute bottom-2.5 right-2.5 rounded-sm bg-ink/85 px-1.5 py-0.5 font-mono text-caption font-medium text-paper">
          {article.videoDuration}
        </span>
      </>
    );
  }
  if (article.type === "photo") {
    return (
      <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-sm bg-ink/85 px-2 py-1 text-caption font-semibold text-paper">
        <Images className="size-3.5" aria-hidden="true" />
        {article.photoCount ?? 0} {t(locale, "photos.count")}
      </span>
    );
  }
  return null;
}

function MetaRow({
  article,
  locale,
  showAuthor = true,
  showReadingTime = false,
  className,
}: {
  article: Article;
  locale: Locale;
  showAuthor?: boolean;
  showReadingTime?: boolean;
  className?: string;
}) {
  const author = getAuthor(article.author);
  const sponsor = article.sponsoredBy ? getSponsor(article.sponsoredBy) : undefined;

  if (article.type === "sponsored" && sponsor) {
    return (
      <p className={cn("text-caption text-muted", className)}>
        {t(locale, "sponsored.label")}{" "}
        <span className="font-semibold text-ink">{sponsor.name}</span>
      </p>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-0.5 text-caption text-muted", className)}>
      {showAuthor && author && (
        <>
          <span className="font-medium text-ink-soft">{author.name}</span>
          <span aria-hidden="true">·</span>
        </>
      )}
      <time dateTime={article.publishedAt}>{formatFeedTime(article.publishedAt, locale)}</time>
      {showReadingTime && article.readingTime > 0 && (
        <>
          <span aria-hidden="true">·</span>
          <span>
            {article.readingTime} {t(locale, "minRead")}
          </span>
        </>
      )}
    </div>
  );
}

function TitleLink({
  article,
  locale,
  className,
}: {
  article: Article;
  locale: Locale;
  className?: string;
}) {
  return (
    <Link
      href={articleHref(locale, article.slug)}
      className={cn("text-ink transition-colors hover:text-accent", className)}
    >
      {article.title[locale]}
    </Link>
  );
}

/**
 * Featured media with a stable, brand-tinted placeholder when an article has
 * no featured image (e.g. API-created articles) — never crashes, no layout
 * shift, no broken-image icon.
 */
function FeaturedMedia({
  article,
  locale,
  sizes,
  priority = false,
  className,
}: {
  article: Article;
  locale: Locale;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (!article.featuredImage) {
    return (
      <div className={cn("relative overflow-hidden bg-line/40", className)} aria-hidden="true">
        <span className="absolute inset-0 flex items-center justify-center px-4 text-center text-[0.625rem] font-semibold tracking-[0.14em] text-faint uppercase">
          {locale === "km" ? site.nameKhmer : site.name}
        </span>
      </div>
    );
  }
  return (
    <ArticleImage
      image={article.featuredImage}
      alt={article.featuredImage.alt[locale]}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}

/** Featured image for a card (used in standalone editorial layouts). */
export function Image({
  article,
  locale,
  sizes,
  priority = false,
  className,
}: {
  article: Article;
  locale: Locale;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <FeaturedMedia article={article} locale={locale} sizes={sizes} priority={priority} className={className} />
  );
}

/** Small featured-image thumbnail (used in hero secondary rails). */
export function Thumb({
  article,
  locale,
  sizes = "128px",
}: {
  article: Article;
  locale: Locale;
  sizes?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-sm">
      <FeaturedMedia article={article} locale={locale} sizes={sizes} className="aspect-[4/3]" />
      <TypeOverlay article={article} locale={locale} />
    </div>
  );
}

/** Full article card — the workhorse of the site. */
export function ArticleCard({
  article,
  locale,
  variant = "standard",
  priority = false,
  sizes,
  showExcerpt = true,
  showReadingTime = false,
  eyebrow,
  className,
}: {
  article: Article;
  locale: Locale;
  variant?: CardVariant;
  priority?: boolean;
  sizes?: string;
  showExcerpt?: boolean;
  /** Show reading time in the meta row (hero cards). */
  showReadingTime?: boolean;
  /** Small editorial kicker rendered above the title row (hero cards). */
  eyebrow?: string;
  className?: string;
}) {
  const author = getAuthor(article.author);

  if (variant === "compact") {
    return (
      <article className={cn("group flex items-start gap-3.5", className)}>
        <Link
          href={articleHref(locale, article.slug)}
          className="relative block w-28 shrink-0 overflow-hidden rounded-sm sm:w-32"
          aria-label={article.title[locale]}
        >
          <FeaturedMedia article={article} locale={locale} sizes="128px" className="aspect-[4/3]" />
          <TypeOverlay article={article} locale={locale} />
        </Link>
        <div className="min-w-0 flex-1">
          <CategoryBadge categorySlug={article.category} locale={locale} className="mb-1" />
          <h3 className="text-base font-semibold leading-snug text-ink line-clamp-3">
            <TitleLink article={article} locale={locale} />
          </h3>
          <MetaRow article={article} locale={locale} showAuthor={false} className="mt-1.5" />
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className={cn("group grid grid-cols-[110px_1fr] gap-4 sm:grid-cols-[200px_1fr] sm:gap-5", className)}>
        <Link
          href={articleHref(locale, article.slug)}
          className="relative block overflow-hidden rounded-sm"
          aria-label={article.title[locale]}
        >
          <FeaturedMedia article={article} locale={locale} sizes="200px" className="aspect-[4/3]" />
          <TypeOverlay article={article} locale={locale} />
        </Link>
        <div className="flex min-w-0 flex-col justify-center">
          <CategoryBadge categorySlug={article.category} locale={locale} className="mb-1.5" />
          <h3 className="text-h4 leading-snug">
            <TitleLink article={article} locale={locale} />
          </h3>
          {showExcerpt && (
            <p className="mt-1.5 hidden text-body-sm text-muted line-clamp-2 sm:block">
              {article.excerpt[locale]}
            </p>
          )}
          <MetaRow article={article} locale={locale} className="mt-2.5" />
        </div>
      </article>
    );
  }

  // standard + hero share structure, differing in scale
  const isHero = variant === "hero";
  const isOpinion = article.type === "opinion";

  return (
    <article className={cn("group flex flex-col", className)}>
      <Link
        href={articleHref(locale, article.slug)}
        className={cn("relative block overflow-hidden rounded-sm", isHero && "mb-4")}
        aria-label={article.title[locale]}
      >
        <FeaturedMedia
          article={article}
          locale={locale}
          priority={priority}
          sizes={sizes ?? (isHero ? "(max-width: 768px) 100vw, 70vw" : "(max-width: 768px) 100vw, 50vw")}
          className={cn("transition-transform duration-500 ease-out group-hover:scale-[1.02]", isHero && "aspect-[16/9]")}
        />
        <TypeOverlay article={article} locale={locale} />
      </Link>

      <div className={cn("flex flex-1 flex-col", isHero && "mt-0")}>
        {eyebrow && (
          <p className="mb-2 text-kicker font-semibold tracking-[0.16em] text-accent uppercase">{eyebrow}</p>
        )}
        <div className="flex items-center gap-2.5">
          <CategoryBadge categorySlug={article.category} locale={locale} />
          {article.type === "sponsored" && (
            <span className="text-kicker rounded-sm bg-accent-soft px-1.5 py-0.5 font-semibold text-accent">
              {t(locale, "sponsored.label").replace(": ", "")}
            </span>
          )}
        </div>

        <h3
          className={cn(
            "mt-2 leading-snug",
            // Hero keeps a clear step above section headings on every screen;
            // the mobile size stays compact so the lead story never towers.
            isHero ? "text-[1.75rem] leading-[1.2] sm:text-[1.9rem] lg:text-[2.05rem] lg:leading-[1.18]" : "text-h3",
          )}
        >
          <TitleLink article={article} locale={locale} />
        </h3>

        {showExcerpt && (
          <p className={cn("mt-2 text-body-sm text-muted line-clamp-2", isHero && "text-body text-ink-soft")}>
            {article.excerpt[locale]}
          </p>
        )}

        <div className="mt-auto flex items-center gap-2 pt-3.5">
          {isOpinion && author ? (
            <>
              <Avatar seed={author.avatarSeed} name={author.name} className="size-7" />
              <MetaRow article={article} locale={locale} showReadingTime={showReadingTime} />
            </>
          ) : (
            <MetaRow article={article} locale={locale} showReadingTime={showReadingTime} />
          )}
        </div>
      </div>
    </article>
  );
}

/** Numbered "Most Read" / trending list item. */
export function TrendingItem({
  article,
  locale,
  rank,
  large = false,
  className,
}: {
  article: Article;
  locale: Locale;
  rank: number;
  /** Oversized ranking numeral (Most Read section). */
  large?: boolean;
  className?: string;
}) {
  return (
    <article className={cn("group flex gap-4", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "font-serif font-bold leading-none text-line-strong transition-colors group-hover:text-accent",
          large ? "text-5xl sm:text-6xl" : "text-3xl",
        )}
      >
        {String(rank).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <h3 className={cn("font-semibold leading-snug text-ink", large ? "text-body" : "text-base")}>
          <Link href={articleHref(locale, article.slug)} className="transition-colors hover:text-accent">
            {article.title[locale]}
          </Link>
        </h3>
        <MetaRow article={article} locale={locale} showAuthor={false} className="mt-1.5" />
      </div>
    </article>
  );
}
