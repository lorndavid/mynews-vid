import { TrendingItem } from "./article-card";
import { SectionHeading } from "../ui/section-heading";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { searchHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

/** "Most Read" / trending — numbered list, sidebar-friendly. */
export function TrendingNews({
  articles,
  locale,
  title,
  className,
}: {
  articles: Article[];
  locale: Locale;
  title: string;
  className?: string;
}) {
  if (articles.length === 0) return null;
  return (
    <section aria-label={title} className={className}>
      <SectionHeading title={title} as="h3" />
      <ol className="space-y-4">
        {articles.map((article, i) => (
          <li key={article.slug}>
            <TrendingItem article={article} locale={locale} rank={i + 1} />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Clickable trending-topic chips. */
export function TrendingTopics({ locale, className }: { locale: Locale; className?: string }) {
  const topics = [
    { en: "Cambodia", km: "កម្ពុជា" },
    { en: "Phnom Penh", km: "ភ្នំពេញ" },
    { en: "Economy", km: "សេដ្ឋកិច្ច" },
    { en: "Technology", km: "បច្ចេកវិទ្យា" },
    { en: "Sports", km: "កីឡា" },
    { en: "AI", km: "បញ្ញាសិប្បនិម្មិត" },
  ];
  return (
    <div
      className={cn(
        "no-scrollbar -mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-1 snap-x snap-proximity sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0",
        className,
      )}
      aria-label={t(locale, "trending.title")}
    >
      <span className="shrink-0 text-kicker text-muted">{t(locale, "trending.title")}</span>
      {topics.map((topic) => (
        <a
          key={topic.en}
          href={searchHref(locale, { q: topic[locale] })}
          className="shrink-0 snap-start rounded-full border border-line-strong px-3.5 py-2.5 text-caption font-semibold text-ink-soft transition-colors hover:border-accent hover:text-accent"
        >
          #{topic[locale]}
        </a>
      ))}
    </div>
  );
}
