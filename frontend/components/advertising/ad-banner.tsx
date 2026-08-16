import { cn } from "@/lib/utils";
import { getSponsor } from "@/lib/data";
import { t } from "@/lib/i18n";
import type { AdSlot, Locale } from "@/lib/types";

const SLOT_HEIGHTS: Partial<Record<AdSlot, string>> = {
  "top-banner": "min-h-20",
  leaderboard: "min-h-[90px]",
  "in-content": "min-h-24",
  sidebar: "min-h-56",
  "mobile-banner": "min-h-16",
};

/**
 * Ad placeholders — clearly labelled, never styled like editorial content.
 * Dimensions match common slots so a real ad network (GPT, AdSense, etc.)
 * can drop in later without markup changes.
 */
export function AdBanner({
  slot,
  label,
  sponsorSlug,
  locale,
  className,
}: {
  slot: AdSlot;
  label: string;
  sponsorSlug: string;
  locale: Locale;
  className?: string;
}) {
  const sponsor = getSponsor(sponsorSlug);

  return (
    <aside
      aria-label={label}
      className={cn(
        "flex w-full flex-col items-center justify-center rounded-sm border border-dashed border-line-strong bg-paper/60 px-4 py-3 dark:bg-surface-raised/40",
        SLOT_HEIGHTS[slot],
        className,
      )}
    >
      <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-faint uppercase">{label}</p>
      {sponsor && (
        <p className="mt-1.5 text-body-sm font-semibold text-muted">
          {sponsor.name}
          <span className="mx-1.5 text-faint">·</span>
          <span className="font-normal text-faint">{sponsor.tagline[locale]}</span>
        </p>
      )}
      <p className="mt-1 text-[0.6875rem] text-faint/80">{t(locale, "ad.connectLater")}</p>
    </aside>
  );
}

/** Simple centered leaderboard used on the homepage. */
export function LeaderboardAd({
  label,
  sponsorSlug,
  locale,
  className,
}: {
  label: string;
  sponsorSlug: string;
  locale: Locale;
  className?: string;
}) {
  return (
    <div className={cn("border-y border-line bg-paper py-3", className)}>
      <AdBanner slot="leaderboard" label={label} sponsorSlug={sponsorSlug} locale={locale} className="mx-auto max-w-3xl" />
    </div>
  );
}
