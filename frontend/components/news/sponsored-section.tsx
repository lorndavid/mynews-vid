import { Megaphone } from "lucide-react";
import { ArticleCard } from "./article-card";
import { SectionHeading } from "../ui/section-heading";
import { t } from "@/lib/i18n";
import type { Article, Locale } from "@/lib/types";

/**
 * Sponsored-content section. Every card is explicitly labelled
 * "Sponsored" — never disguised as editorial.
 */
export function SponsoredSection({ articles, locale }: { articles: Article[]; locale: Locale }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label={t(locale, "sponsoredSection.title")} className="rounded-md border border-line bg-surface p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Megaphone className="size-4 text-accent" aria-hidden="true" />
        <h2 className="text-h3">{t(locale, "sponsoredSection.title")}</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {articles.slice(0, 2).map((a) => (
          <ArticleCard key={a.slug} article={a} locale={locale} variant="horizontal" sizes="(max-width: 768px) 100vw, 50vw" />
        ))}
      </div>
      <p className="mt-5 border-t border-line pt-3 text-caption text-faint">
        {t(locale, "sponsoredContent.note")}
      </p>
    </section>
  );
}
