"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useSiteConfig } from "@/lib/api/siteConfig";
import { getTickerItems, type TickerItem } from "@/lib/api/ticker";
import type { Locale } from "@/lib/types";

function tickerHref(item: TickerItem, locale: Locale): string | null {
  if (!item.url) return null;
  // Internal article links arrive without the locale prefix.
  if (item.url.startsWith("/article/")) return `/${locale}${item.url}`;
  if (item.url.startsWith("http://") || item.url.startsWith("https://")) return item.url;
  return `/${locale}${item.url.startsWith("/") ? item.url : `/${item.url}`}`;
}

/**
 * Live news ticker — a seamless scrolling strip directly under the header.
 *
 * Data and behavior (enabled, speed, direction, pause) come from the backend
 * site configuration, so the admin controls it without code changes. The
 * track content is duplicated once for the seamless loop; the duplicate is
 * hidden from assistive technology. Pauses on hover/focus and fully stops
 * under `prefers-reduced-motion` (where it becomes a scrollable list).
 */
export function LiveTicker({ locale }: { locale: Locale }) {
  const config = useSiteConfig();
  const [items, setItems] = useState<TickerItem[]>([]);

  useEffect(() => {
    let active = true;
    getTickerItems().then((list) => {
      if (active) setItems(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const enabled = config?.ticker.enabled ?? false;
  if (!enabled || items.length === 0) return null;

  const speed = config?.ticker.speed ?? 40;
  const direction = config?.ticker.direction === "right" ? "right" : "left";
  const pauseOnHover = config?.ticker.pauseOnHover ?? true;
  const pauseOnFocus = config?.ticker.pauseOnFocus ?? true;
  const label = config?.ticker.label?.[locale] ?? (locale === "km" ? "ផ្សាយផ្ទាល់" : "LIVE");

  const visible = items.filter((i) => i.text[locale] || i.text.en || i.text.km);

  const track = (ariaHidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden || undefined}>
      {visible.map((item, i) => {
        const text = item.text[locale] || item.text.en || item.text.km;
        const href = tickerHref(item, locale);
        const content = (
          <>
            <span className="text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:text-accent">{text}</span>
            <span className="mx-5 text-faint" aria-hidden="true">•</span>
          </>
        );
        return (
          <span key={`${item.id}-${i}`} className="flex items-center whitespace-nowrap">
            {href ? (
              <a href={href} className="focus-visible:outline-accent">{content}</a>
            ) : (
              content
            )}
          </span>
        );
      })}
    </div>
  );

  return (
    <div
      className={cn(
        "relative z-10 flex items-stretch overflow-hidden border-b border-line bg-surface",
        pauseOnHover && "ticker-pause-hover",
        pauseOnFocus && "ticker-pause-focus",
      )}
      role="region"
      aria-label={label}
    >
      <div className="flex shrink-0 items-center gap-1.5 border-r border-line bg-ink px-3 text-[0.6875rem] font-bold tracking-[0.08em] text-paper uppercase dark:bg-ink-soft dark:text-paper sm:px-4">
        <span className="relative flex size-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
        </span>
        {label}
      </div>
      <div className="no-scrollbar relative flex-1 overflow-x-auto overflow-y-hidden" tabIndex={0}>
        <div
          className="ticker-track"
          data-direction={direction}
          style={{ "--ticker-duration": `${Math.max(12, speed)}s` } as React.CSSProperties}
        >
          {track(false)}
          {track(true)}
        </div>
      </div>
    </div>
  );
}
