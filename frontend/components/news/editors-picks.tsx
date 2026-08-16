import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Image, Thumb } from "./article-card";
import { SectionHeading } from "../ui/section-heading";
import { t } from "@/lib/i18n";
import { articleHref } from "@/lib/links";
import { formatFeedTime } from "@/lib/dates";
import type { Article, Locale } from "@/lib/types";

function PickLabel({ locale }: { locale: Locale }) {
  return (
    <p className="mb-2 inline-flex items-center gap-1 text-caption font-semibold text-accent">
      <BadgeCheck className="size-3.5" aria-hidden="true" />
      {t(locale, "editorPick.label")}
    </p>
  );
}

/**
 * Editor's Picks — the premium section: one large feature (image, headline,
 * short editorial description, "Read story →") with two supporting stories
 * carrying their own images.
 */
export function EditorsPicks({ articles, locale }: { articles: Article[]; locale: Locale }) {
  if (articles.length === 0) return null;
  const [lead, ...rest] = articles;

  return (
    <section aria-label={t(locale, "editorsPicks.title")}>
      <SectionHeading title={t(locale, "editorsPicks.title")} subtitle={t(locale, "editorsPicks.subtitle")} />

      <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:gap-8">
        {/* Large feature */}
        <div className="lg:col-span-7">
          <PickLabel locale={locale} />
          <Link
            href={articleHref(locale, lead.slug)}
            className="group relative block overflow-hidden rounded-sm"
            aria-label={lead.title[locale]}
          >
            <Image article={lead} locale={locale} sizes="(max-width: 768px) 100vw, 60vw" />
          </Link>
          <h3 className="mt-4 text-h2 leading-snug">
            <Link href={articleHref(locale, lead.slug)} className="text-ink transition-colors hover:text-accent">
              {lead.title[locale]}
            </Link>
          </h3>
          <p className="mt-2 text-body-sm text-muted line-clamp-2">{lead.excerpt[locale]}</p>
          <Link
            href={articleHref(locale, lead.slug)}
            className="group mt-4 inline-flex items-center gap-1.5 text-caption font-semibold text-accent hover:underline underline-offset-4"
          >
            {t(locale, "readMore")}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Supporting stories */}
        <div className="space-y-5 lg:col-span-5">
          {rest.slice(0, 2).map((a) => (
            <div key={a.slug} className="group flex gap-4 border-t border-line pt-5 first:border-t-0 first:pt-0 sm:gap-5">
              <div className="min-w-0 flex-1">
                <PickLabel locale={locale} />
                <h4 className="text-h4 leading-snug">
                  <Link href={articleHref(locale, a.slug)} className="text-ink transition-colors hover:text-accent">
                    {a.title[locale]}
                  </Link>
                </h4>
                <time dateTime={a.publishedAt} className="mt-2 block text-caption text-faint">
                  {formatFeedTime(a.publishedAt, locale)}
                </time>
              </div>
              <Link
                href={articleHref(locale, a.slug)}
                className="relative block w-28 shrink-0 overflow-hidden rounded-sm sm:w-36"
                aria-label={a.title[locale]}
              >
                <Thumb article={a} locale={locale} sizes="144px" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
