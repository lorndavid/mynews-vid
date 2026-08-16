export const SITE_TIMEZONE = process.env.SITE_TIMEZONE ?? "Asia/Phnom_Penh";

/** Day key in the site timezone: YYYY-MM-DD. */
export function dayKey(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Estimate reading time (minutes) from the total characters of article text. */
export function readingTimeFromBlocks(blocks: { text?: { en?: string; km?: string }; items?: Array<{ en?: string; km?: string }> }[]): number {
  let chars = 0;
  for (const b of blocks ?? []) {
    if (b.text) chars += (b.text.en?.length ?? 0) + (b.text.km?.length ?? 0);
    for (const item of b.items ?? []) chars += (item.en?.length ?? 0) + (item.km?.length ?? 0);
  }
  return Math.max(1, Math.round(chars / 900));
}
