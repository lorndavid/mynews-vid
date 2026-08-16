"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { localeCookieValue } from "@/lib/locale-shared";
import { alternateLocalePath } from "@/lib/links";
import type { Locale } from "@/lib/types";

const OPTIONS: Array<{ value: Locale; label: string }> = [
  { value: "km", label: "ខ្មែរ" },
  { value: "en", label: "EN" },
];

/**
 * Language switcher — plain links between the /km and /en editions of the
 * current path (no reload, no router.refresh). Also records the choice in
 * a cookie so the middleware keeps sending un-prefixed visits there.
 */
export function LanguageSwitcher({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname();

  return (
    <div
      className={cn("flex items-center gap-0.5 rounded-full border border-line-strong p-0.5", className)}
      role="group"
      aria-label="Language / ភាសា"
    >
      {OPTIONS.map((opt) => {
        const active = opt.value === locale;
        const href = alternateLocalePath(pathname, opt.value);
        return (
          <Link
            key={opt.value}
            href={href}
            onClick={() => {
              if (!active) document.cookie = localeCookieValue(opt.value);
            }}
            aria-pressed={active}
            aria-label={opt.value === "km" ? "ភាសាខ្មែរ" : "English"}
            className={cn(
              "rounded-full px-2 py-0.5 text-[0.75rem] font-semibold transition-colors",
              active
                ? "bg-ink text-paper dark:bg-ink-soft dark:text-paper"
                : "text-muted hover:text-ink dark:hover:text-ink-soft",
            )}
          >
            {opt.label}
          </Link>
        );
      })}
    </div>
  );
}
