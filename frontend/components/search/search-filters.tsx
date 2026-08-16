"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { topLevelCategories } from "@/lib/data";
import { t } from "@/lib/i18n";
import { searchHref } from "@/lib/links";
import type { Locale } from "@/lib/types";

const FILTER_SECTIONS = ["cambodia", "business", "technology", "sports", "entertainment", "lifestyle", "world", "opinion"];

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <label className="flex items-center gap-2 text-caption font-semibold text-muted">
      <span>{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-sm border border-line-strong bg-surface px-2 text-caption font-medium text-ink focus:border-accent focus:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

/**
 * Category chips + sort + timeframe. All changes go through the URL so
 * results stay server-rendered and shareable.
 */
export function SearchFilters({ locale }: { locale: Locale }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "relevance";
  const timeframe = searchParams.get("timeframe") ?? "all";

  function update(params: Record<string, string>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(params)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    next.delete("page");
    const hrefParams: Record<string, string> = {};
    next.forEach((v, k) => {
      hrefParams[k] = v;
    });
    router.replace(searchHref(locale, hrefParams), { scroll: false });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label={t(locale, "filters.all")}>
        <button
          type="button"
          onClick={() => update({ category: "" })}
          aria-pressed={!category}
          className={cn(
            "shrink-0 rounded-full border px-3.5 py-1.5 text-caption font-semibold transition-colors",
            !category
              ? "border-ink bg-ink text-paper dark:border-ink-soft dark:bg-ink-soft dark:text-paper"
              : "border-line-strong text-ink-soft hover:border-ink hover:text-ink",
          )}
        >
          {t(locale, "filters.all")}
        </button>
        {FILTER_SECTIONS.map((slug) => {
          const cat = topLevelCategories.find((c) => c.slug === slug);
          if (!cat) return null;
          const active = category === slug;
          return (
            <button
              key={slug}
              type="button"
              onClick={() => update({ category: active ? "" : slug })}
              aria-pressed={active}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-caption font-semibold transition-colors",
                active
                  ? "border-ink bg-ink text-paper dark:border-ink-soft dark:bg-ink-soft dark:text-paper"
                  : "border-line-strong text-ink-soft hover:border-ink hover:text-ink",
              )}
            >
              {cat.name[locale]}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Select
          label={t(locale, "filters.sort")}
          value={sort}
          onChange={(v) => update({ sort: v === "relevance" ? "" : v })}
          options={[
            { value: "relevance", label: t(locale, "filters.relevance") },
            { value: "newest", label: t(locale, "filters.newest") },
          ]}
        />
        <Select
          label={t(locale, "filters.timeframe")}
          value={timeframe}
          onChange={(v) => update({ timeframe: v === "all" ? "" : v })}
          options={[
            { value: "all", label: t(locale, "filters.anyTime") },
            { value: "day", label: t(locale, "filters.lastDay") },
            { value: "week", label: t(locale, "filters.lastWeek") },
            { value: "month", label: t(locale, "filters.lastMonth") },
          ]}
        />
      </div>
      <span className="sr-only">{q}</span>
    </div>
  );
}
