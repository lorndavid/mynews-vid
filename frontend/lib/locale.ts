import { cookies } from "next/headers";
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE } from "./locale-shared";
import type { Locale } from "./types";

export { LOCALE_COOKIE, DEFAULT_LOCALE, isLocale, localeCookieValue } from "./locale-shared";

/**
 * Resolve the edition from the [locale] URL segment — sync and static-safe.
 * Every page under /[locale] should derive its locale from `params` this way
 * so both editions stay statically pre-rendered.
 */
export function resolveLocale(raw: string | undefined): Locale {
  return isLocale(raw) ? raw : DEFAULT_LOCALE;
}

/**
 * Cookie-backed locale (dynamic rendering). Used only where the URL params
 * are unavailable — e.g. the segment-level not-found page. The middleware
 * keeps the cookie in sync with the URL prefix, so this matches the edition.
 */
export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
