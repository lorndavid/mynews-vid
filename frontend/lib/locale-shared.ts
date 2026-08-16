import type { Locale } from "./types";

/** Shared locale constants — safe to import from client components. */
export const LOCALE_COOKIE = "sovann_lang";
export const DEFAULT_LOCALE: Locale = "km";

export function isLocale(value: string | undefined): value is Locale {
  return value === "km" || value === "en";
}

/** Client-side cookie writer (used by the language switcher). */
export function localeCookieValue(locale: Locale): string {
  return `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
