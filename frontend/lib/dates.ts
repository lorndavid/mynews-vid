import type { Locale } from "./types";

/**
 * All timestamps are stored in Phnom Penh time. Every formatting helper
 * resolves date parts through the site timezone (not the server or browser
 * local timezone), so the server render and client hydration always agree —
 * no hydration mismatches around midnight.
 */
export const SITE_TIMEZONE = "Asia/Phnom_Penh";

export const KHmer_MONTHS = [
  "មករា",
  "កុម្ភៈ",
  "មីនា",
  "មេសា",
  "ឧសភា",
  "មិថុនា",
  "កក្កដា",
  "សីហា",
  "កញ្ញា",
  "តុលា",
  "វិច្ឆិកា",
  "ធ្នូ",
];

export function parseDate(iso: string): Date {
  return new Date(iso);
}

interface ZonedParts {
  year: number;
  month: number; // 0-11
  day: number;
  hour: number;
  minute: number;
}

const partFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: SITE_TIMEZONE,
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  hour12: false,
});

/** Date/time parts in the site timezone — deterministic across machines. */
function zonedParts(iso: string): ZonedParts {
  const d = parseDate(iso);
  const parts = partFormatter.formatToParts(d);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month") - 1,
    day: get("day"),
    hour: get("hour") % 24,
    minute: get("minute"),
  };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** "Aug 15, 2026" / "១៥ សីហា ២០២៦" — Latin digits, Khmer month names. */
export function formatDate(iso: string, locale: Locale): string {
  const p = zonedParts(iso);
  if (locale === "km") {
    return `${p.day} ${KHmer_MONTHS[p.month]} ${p.year}`;
  }
  const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${MONTHS_SHORT[p.month]} ${p.day}, ${p.year}`;
}

/** Short form: "Aug 15" / "១៥ សីហា" */
export function formatDateShort(iso: string, locale: Locale): string {
  const p = zonedParts(iso);
  if (locale === "km") {
    return `${p.day} ${KHmer_MONTHS[p.month]}`;
  }
  const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${MONTHS_SHORT[p.month]} ${p.day}`;
}

/** "09:42 PM" style clock time (Latin digits). */
export function formatTime(iso: string, locale: Locale): string {
  const p = zonedParts(iso);
  void locale;
  const hour12 = p.hour % 12 === 0 ? 12 : p.hour % 12;
  const suffix = p.hour < 12 ? "AM" : "PM";
  return `${pad(hour12)}:${pad(p.minute)} ${suffix}`;
}

/** Full datetime used in metadata & structured data (ISO). */
export function toIso(iso: string): string {
  return parseDate(iso).toISOString();
}

/** "5 min ago" / "៥ នាទីមុន" — computed from wall-clock in site time. */
export function timeAgo(iso: string, locale: Locale): string {
  // Compare in site timezone: convert both to epoch via UTC reference.
  // Asia/Phnom_Penh = UTC+7 with no DST.
  const epoch = (y: number, mo: number, d: number, h: number, mi: number) =>
    Date.UTC(y, mo, d, h - 7, mi);
  const p = zonedParts(iso);
  const now = zonedParts(new Date().toISOString());
  const diffMs =
    epoch(now.year, now.month, now.day, now.hour, now.minute) -
    epoch(p.year, p.month, p.day, p.hour, p.minute);
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return locale === "km" ? "ទើបតែប៉ុន្មាននាទី" : "just now";
  if (minutes < 60) {
    return locale === "km" ? `${minutes} នាទីមុន` : `${minutes} min ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return locale === "km" ? `${hours} ម៉ោងមុន` : `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return locale === "km" ? `${days} ថ្ងៃមុន` : `${days} days ago`;
  return formatDateShort(iso, locale);
}

/** Latest-feed timestamp: clock time for today's items, short date otherwise. */
export function formatFeedTime(iso: string, locale: Locale): string {
  const p = zonedParts(iso);
  const now = zonedParts(new Date().toISOString());
  const sameDay = p.year === now.year && p.month === now.month && p.day === now.day;
  return sameDay ? formatTime(iso, locale) : formatDateShort(iso, locale);
}

/** Nice count formatting: 12.4K / 1.2M (Latin digits). */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
