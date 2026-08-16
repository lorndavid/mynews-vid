import { ArticleCard } from "./article-card";
import { SectionHeading } from "../ui/section-heading";
import { t } from "@/lib/i18n";
import type { Article, Locale } from "@/lib/types";

/** "You may also like" — category/tag-similar stories. */
export function RelatedArticles({ articles, locale }: { articles: Article[]; locale: Locale }) {
  if (articles.length === 0) return null;
  return (
    <section aria-label={t(locale, "related.title")}>
      <SectionHeading title={t(locale, "related.title")} />
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} locale={locale} showExcerpt={false} sizes="(max-width: 768px) 100vw, 33vw" />
        ))}
      </div>
    </section>
  );
}
