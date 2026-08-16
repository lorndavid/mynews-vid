"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { KHmer_MONTHS, SITE_TIMEZONE } from "@/lib/dates";
import type { Locale } from "@/lib/types";

/** 0-9 → Khmer numerals. */
function kmDigits(n: number | string): string {
  const map = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];
  return String(n).replace(/[0-9]/g, (d) => map[Number(d)]);
}

const WEEKDAYS: Record<Locale, string[]> = {
  km: ["អាទិត្យ", "ច័ន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};

function formatInTimeZone(d: Date): { weekday: number; day: number; month: number; year: number; h: number; m: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE_TIMEZONE,
    weekday: "short",
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  // hour12:false can still emit "24" at midnight in some engines; normalize.
  const hour = Number(get("hour"));
  const day = Number(get("day"));
  const month = Number(get("month")) - 1;
  const year = Number(get("year"));
  // Weekday via UTC so the server's local timezone never shifts the result.
  const weekday = new Date(Date.UTC(year, month, day)).getUTCDay();
  return {
    weekday,
    day,
    month,
    year,
    h: hour === 24 ? 0 : hour,
    m: Number(get("minute")),
  };
}

/**
 * Live date + time for the header — Phnom Penh local time, Khmer numerals
 * and Khmer month/weekday names in the km edition. Updates every 30s.
 *
 * `variant="topbar"` renders the full date + time as a plain row (used in
 * the header's top utility bar); the default "nav" variant is a compact
 * pill that drops the date on smaller screens.
 */
export function LiveClock({
  locale,
  compact = false,
  variant = "nav",
}: {
  locale: Locale;
  compact?: boolean;
  variant?: "topbar" | "nav";
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  // Match the server render (no clock content) so hydration never differs.
  if (!now) return <span aria-hidden="true" />;

  const { weekday, day, month, year, h, m } = formatInTimeZone(now);
  const pad = (n: number) => String(n).padStart(2, "0");

  const dateLabel =
    locale === "km"
      ? `${WEEKDAYS.km[weekday]} ${kmDigits(day)} ${KHmer_MONTHS[month]} ${kmDigits(year)}`
      : `${WEEKDAYS.en[weekday]}, ${new Date(year, month, day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
  const timeLabel = locale === "km" ? `${kmDigits(pad(h))}:${kmDigits(pad(m))}` : `${pad(h % 12 || 12)}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;

  if (variant === "topbar") {
    return (
      <div
        aria-label={t(locale, "nav.clock")}
        title={`${timeLabel} · ${dateLabel}`}
        className="flex shrink-0 items-center gap-2 text-caption tabular-nums"
      >
        <Clock3 className="size-3.5 text-accent" aria-hidden="true" />
        <span className="font-semibold text-ink">{timeLabel}</span>
        {/* Full date drops below 380px so the bar never overflows on tiny phones. */}
        <span aria-hidden="true" className="hidden text-line-strong min-[380px]:inline">·</span>
        <span className="hidden text-faint min-[380px]:inline">{dateLabel}</span>
      </div>
    );
  }

  return (
    <div
      aria-label={t(locale, "nav.clock")}
      title={`${timeLabel} · ${dateLabel}`}
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-caption tabular-nums",
        compact ? "hidden xl:flex" : "hidden md:flex",
      )}
    >
      <Clock3 className="size-3.5 text-accent" aria-hidden="true" />
      <span className="font-semibold text-ink">{timeLabel}</span>
      <span aria-hidden="true" className="hidden text-line-strong xl:inline">·</span>
      <span className="hidden text-faint xl:inline">{dateLabel}</span>
    </div>
  );
}
