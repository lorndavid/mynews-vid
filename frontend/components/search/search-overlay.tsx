"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, CornerDownLeft, Search, TrendingUp, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { articleHref, searchHref } from "@/lib/links";
import { formatFeedTime } from "@/lib/dates";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";

const RECENT_KEY = "sovann_recent_searches";
const QUICK_TOPICS = [
  { slug: "cambodia", labelKm: "កម្ពុជា", labelEn: "Cambodia" },
  { slug: "economy", labelKm: "សេដ្ឋកិច្ច", labelEn: "Economy" },
  { slug: "technology", labelKm: "បច្ចេកវិទ្យា", labelEn: "Technology" },
  { slug: "sports", labelKm: "កីឡា", labelEn: "Sports" },
];

interface LiveResult {
  slug: string;
  title: { en: string; km: string };
  categoryName: { en: string; km: string };
  publishedAt: string;
}

function readRecent(): string[] {
  try {
    const list: string[] = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
    return Array.isArray(list) ? list.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function rememberSearch(q: string) {
  try {
    const next = [q, ...readRecent().filter((s) => s !== q)].slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

/**
 * Command-palette search. Opens with Ctrl/Cmd+K, shows trending and recent
 * searches, then live results (debounced) against /api/search. Arrow keys
 * navigate results, Enter opens, Esc closes. No autoplay, no surprise.
 */
export function SearchOverlay({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LiveResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  // Global shortcut: Ctrl/Cmd+K toggles the palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setResults([]);
    setActive(-1);
    setRecent(readRecent());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [open]);

  // Debounced live results.
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setActive(-1);
      return;
    }
    setLoading(true);
    timer.current = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=6`);
        const data = (await res.json()) as { items: LiveResult[] };
        setResults(data.items);
        setActive(data.items.length > 0 ? 0 : -1);
      } catch {
        setResults([]);
        setActive(-1);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [query]);

  function goToSearch(q: string) {
    const trimmed = q.trim();
    setOpen(false);
    rememberSearch(trimmed);
    router.push(searchHref(locale, trimmed ? { q: trimmed } : undefined));
  }

  function goToArticle(result: LiveResult) {
    setOpen(false);
    router.push(articleHref(locale, result.slug));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && results[active]) goToArticle(results[active]);
      else goToSearch(query);
    }
  }

  const topicLabel = (q: { labelKm: string; labelEn: string }) => (locale === "km" ? q.labelKm : q.labelEn);

  return (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => setOpen(true)}
        aria-label={t(locale, "nav.openSearch")}
        title={t(locale, "search.command")}
        className="text-ink-soft"
      >
        <Search className="size-[18px]" />
      </Button>

      {open && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 p-4 pt-[10vh] backdrop-blur-[2px] dark:bg-black/60"
          role="dialog"
          aria-modal="true"
          aria-label={t(locale, "search.quickLabel")}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="animate-menu-in w-full max-w-xl overflow-hidden rounded-md bg-surface shadow-card-hover ring-1 ring-line">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (active >= 0 && results[active]) goToArticle(results[active]);
                else goToSearch(query);
              }}
              className="flex items-center gap-2 border-b border-line px-4"
            >
              <Search className="size-5 shrink-0 text-faint" aria-hidden="true" />
              <Input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={t(locale, "search.placeholder")}
                aria-label={t(locale, "search.placeholder")}
                aria-activedescendant={active >= 0 ? `sr-${results[active]?.slug}` : undefined}
                role="combobox"
                aria-expanded={results.length > 0}
                aria-controls="search-live-results"
                autoComplete="off"
                className="h-14 border-0 bg-transparent px-0 text-base shadow-none focus:ring-0"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setOpen(false)}
                aria-label={t(locale, "nav.close")}
                className="shrink-0 text-muted"
              >
                <X className="size-5" />
              </Button>
            </form>

            <div className="max-h-[46vh] overflow-y-auto p-2">
              {query.trim().length < 2 ? (
                <>
                  {recent.length > 0 && (
                    <div className="mb-3 px-2 pt-1">
                      <p className="text-kicker mb-2 flex items-center gap-1.5 text-faint">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {t(locale, "search.recent")}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {recent.map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => goToSearch(r)}
                            className="rounded-full border border-line px-3 py-1 text-caption font-medium text-ink-soft transition-colors hover:border-accent hover:text-accent"
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="px-2 pb-1">
                    <p className="text-kicker mb-2 flex items-center gap-1.5 text-faint">
                      <TrendingUp className="size-3.5" aria-hidden="true" />
                      {t(locale, "search.trending")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_TOPICS.map((topic) => (
                        <button
                          key={topic.slug}
                          type="button"
                          onClick={() => goToSearch(topicLabel(topic))}
                          className="rounded-full border border-line px-3 py-1 text-caption font-medium text-ink-soft transition-colors hover:border-accent hover:text-accent"
                        >
                          #{topicLabel(topic)}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : loading ? (
                <div className="space-y-2 p-2" aria-hidden="true">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-9 w-full" />
                  ))}
                </div>
              ) : results.length === 0 ? (
                <p className="px-2 py-3 text-body-sm text-muted">{t(locale, "search.noResults")}</p>
              ) : (
                <ul id="search-live-results" className="space-y-0.5" role="listbox">
                  {results.map((r, i) => (
                    <li key={r.slug} role="option" aria-selected={i === active} id={`sr-${r.slug}`}>
                      <button
                        type="button"
                        onClick={() => goToArticle(r)}
                        onMouseEnter={() => setActive(i)}
                        className={cn(
                          "flex w-full items-baseline gap-3 rounded-sm px-3 py-2.5 text-left transition-colors",
                          i === active ? "bg-accent-soft" : "hover:bg-ink/[0.04]",
                        )}
                      >
                        <Search className="size-3.5 shrink-0 self-center text-faint" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className={cn("block truncate text-[0.9375rem] font-medium", i === active ? "text-accent" : "text-ink")}>
                            {r.title[locale]}
                          </span>
                          <span className="mt-0.5 block text-caption text-faint">
                            {r.categoryName[locale]}
                            {" · "}
                            {formatFeedTime(r.publishedAt, locale)}
                          </span>
                        </span>
                        {i === active && <CornerDownLeft className="size-3.5 shrink-0 self-center text-accent" aria-hidden="true" />}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line px-4 py-2">
              <span className="text-[0.6875rem] text-faint">{t(locale, "search.hint")}</span>
              <button
                type="button"
                onClick={() => goToSearch(query)}
                className="text-[0.6875rem] font-semibold text-accent hover:underline underline-offset-4"
              >
                {t(locale, "search.submit")} →
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
