"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { t } from "@/lib/i18n";
import { articleHref } from "@/lib/links";
import type { BreakingItem, Locale } from "@/lib/types";

const STORAGE_KEY = "sovann_dismissed_breaking";

/**
 * Breaking-news strip. Dismissal is remembered locally; the strip is
 * in-flow (no fixed overlay), collapses smoothly, and never animates
 * flashing content. Swap the static items for a real-time feed later.
 */
export function BreakingBar({ items, locale }: { items: BreakingItem[]; locale: Locale }) {
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && JSON.parse(saved).includes(new Date().toDateString())) {
        setDismissed(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  if (!mounted || dismissed || items.length === 0) return null;

  return (
    <div className="relative overflow-hidden border-b border-line bg-ink text-paper dark:bg-surface-raised dark:border-line">
      <Container className="flex items-stretch">
        <span className="mr-3 flex items-center gap-2 py-2 text-kicker font-bold tracking-wider text-brand-300">
          <span aria-hidden="true" className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-300 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-brand-400" />
          </span>
          {t(locale, "breaking.label")}
        </span>
        <div
          className="flex min-w-0 flex-1 flex-wrap items-center gap-x-6 gap-y-1.5 py-2 sm:flex-nowrap sm:overflow-x-auto sm:no-scrollbar"
          role="region"
          aria-label={t(locale, "breaking.label")}
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={articleHref(locale, item.articleSlug)}
              className="min-w-0 text-[0.9375rem] font-semibold text-paper/95 underline-offset-4 break-words transition-colors hover:text-brand-300 hover:underline dark:text-ink-soft sm:shrink-0 sm:whitespace-nowrap"
            >
              {item.headline[locale]}
            </Link>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setDismissed(true);
            try {
              const saved = localStorage.getItem(STORAGE_KEY);
              const list = saved ? JSON.parse(saved) : [];
              localStorage.setItem(STORAGE_KEY, JSON.stringify([...list, new Date().toDateString()]));
            } catch {
              /* ignore */
            }
          }}
          aria-label={t(locale, "nav.close")}
          className="ml-2 shrink-0 px-1 text-paper/60 transition-colors hover:text-paper dark:text-muted dark:hover:text-ink-soft"
        >
          <X className="size-4" />
        </button>
      </Container>
    </div>
  );
}
