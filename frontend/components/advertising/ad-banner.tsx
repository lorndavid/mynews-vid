import Image from "next/image";
import { cn } from "@/lib/utils";
import { getSponsor } from "@/lib/data";
import { t } from "@/lib/i18n";
import type { AdSlot, AdUnit, Locale } from "@/lib/types";

const SLOT_HEIGHTS: Partial<Record<AdSlot, string>> = {
  "top-banner": "min-h-20",
  leaderboard: "min-h-[90px]",
  "in-content": "min-h-24",
  sidebar: "min-h-56",
  "mobile-banner": "min-h-16",
};

/**
 * Advertisement unit. When the backend provides a real ad (image + link)
 * it renders the actual banner, clearly labelled "ADVERTISEMENT"; otherwise
 * it falls back to a labelled placeholder. Never styled like editorial
 * content.
 */
export function AdBanner({
  slot,
  label,
  sponsorSlug,
  locale,
  className,
  ad,
}: {
  slot: AdSlot;
  label: string;
  sponsorSlug: string;
  locale: Locale;
  className?: string;
  /** Full ad unit from the backend — enables the real image banner. */
  ad?: AdUnit | null;
}) {
  const sponsor = getSponsor(sponsorSlug);
  const image = ad?.desktopImage ?? ad?.image;
  const mobileImage = ad?.mobileImage ?? image;
  const href = ad?.targetUrl;

  // Real ad with an image → render the actual banner.
  if (ad && image && href) {
    return (
      <aside aria-label={label} className={cn("flex w-full flex-col items-center", className)}>
        <p className="mb-1 text-[0.625rem] font-semibold tracking-[0.14em] text-faint uppercase">{label}</p>
        <a
          href={href}
          target={ad.openInNewTab ? "_blank" : undefined}
          rel={ad.openInNewTab ? "noopener noreferrer" : undefined}
          className="block w-full overflow-hidden rounded-sm border border-line bg-paper transition-opacity hover:opacity-95"
        >
          {/* Desktop image (hidden on small screens when a mobile image exists) */}
          <Image
            src={image.src}
            alt={image.alt?.[locale] ?? ""}
            width={image.width || 728}
            height={image.height || 90}
            className={cn("h-auto w-full object-contain", mobileImage && mobileImage.src !== image.src && "hidden md:block")}
            loading="lazy"
          />
          {/* Mobile image */}
          {mobileImage && mobileImage.src !== image.src && (
            <Image
              src={mobileImage.src}
              alt={mobileImage.alt?.[locale] ?? ""}
              width={mobileImage.width || 320}
              height={mobileImage.height || 100}
              className="h-auto w-full object-contain md:hidden"
              loading="lazy"
            />
          )}
        </a>
      </aside>
    );
  }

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
  ad,
}: {
  label: string;
  sponsorSlug: string;
  locale: Locale;
  className?: string;
  ad?: AdUnit | null;
}) {
  return (
    <div className={cn("border-y border-line bg-paper py-3", className)}>
      <AdBanner slot="leaderboard" label={label} sponsorSlug={sponsorSlug} locale={locale} ad={ad} className="mx-auto max-w-3xl" />
    </div>
  );
}
