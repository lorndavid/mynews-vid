"use client";

import { cn } from "@/lib/utils";
import { useSiteConfig } from "@/lib/api/siteConfig";
import type { Locale } from "@/lib/types";

/**
 * Site logo. The active logo comes from the backend (admin uploads it via
 * the Branding settings → MinIO → site config). When no logo is configured
 * (first install / config error / missing asset) a clearly-styled text
 * wordmark is shown as a safe fallback — it never overrides an uploaded
 * logo.
 */
export function SiteLogo({
  locale,
  className,
  size = "header",
}: {
  locale: Locale;
  className?: string;
  size?: "header" | "footer";
}) {
  const config = useSiteConfig();
  const logo = config?.branding.logo;
  const darkLogo = config?.branding.darkLogo;
  const wordmark = config?.branding.logoText || "SOVANN";

  const imgClass =
    size === "footer"
      ? "h-9 w-auto object-contain"
      : "h-8 w-auto object-contain sm:h-9";

  if (logo?.url) {
    return (
      <span className={cn("flex items-center", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logo.url}
          alt={wordmark}
          width={logo.width || 160}
          height={logo.height || 40}
          className={cn(imgClass, darkLogo?.url && "dark:hidden")}
        />
        {darkLogo?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={darkLogo.url}
            alt={wordmark}
            width={darkLogo.width || 160}
            height={darkLogo.height || 40}
            className={cn(imgClass, "hidden dark:block")}
          />
        )}
      </span>
    );
  }

  // Safe fallback wordmark (only when no logo is configured).
  return (
    <span className={cn("flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "font-serif font-bold tracking-tight text-ink",
          size === "footer" ? "text-2xl" : "text-[1.4rem] sm:text-[1.65rem]",
        )}
      >
        {wordmark}
      </span>
      <span className="hidden text-caption font-medium text-muted sm:inline">
        {locale === "km" ? "សូវ៉ាន់" : "Sovann"}
      </span>
    </span>
  );
}
