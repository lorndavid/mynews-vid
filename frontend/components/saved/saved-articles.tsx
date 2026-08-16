"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArticleCard } from "@/components/news/article-card";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { articleBySlug } from "@/lib/data";
import { t } from "@/lib/i18n";
import { homeHref } from "@/lib/links";
import type { Article, Locale } from "@/lib/types";

const STORAGE_KEY = "sovann_saved";

/**
 * Saved articles, read from localStorage (logged-out state). When real
 * accounts arrive, swap localStorage for the user's saved list API.
 */
export function SavedArticles({ locale }: { locale: Locale }) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const slugs: string[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      setArticles(slugs.map((s) => articleBySlug.get(s)).filter((a): a is Article => Boolean(a)));
    } catch {
      setArticles([]);
    }
    setReady(true);
  }, []);

  return (
    <div>
      {ready && articles.length === 0 ? (
        <EmptyState
          title={t(locale, "saved.empty")}
          description={t(locale, "saved.emptyHint")}
          action={
            <Link href={homeHref(locale)} className="">
              <Button variant="primary">{t(locale, "notFound.backHome")}</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} locale={locale} showExcerpt={false} sizes="(max-width: 768px) 100vw, 33vw" />
          ))}
        </div>
      )}
    </div>
  );
}
