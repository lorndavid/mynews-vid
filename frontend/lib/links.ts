import type { Locale } from "./types";

/**
 * Locale-aware link builders. Every internal link on the site goes
 * through these so the /km and /en editions are always consistently
 * prefixed (and never accidentally locale-less).
 */

export const homeHref = (locale: Locale) => `/${locale}`;

export const articleHref = (locale: Locale, slug: string) => `/${locale}/article/${slug}`;

export const categoryHref = (locale: Locale, slug: string, query?: string) => `/${locale}/${slug}${query ?? ""}`;

/** Paginated category URL: page 1 keeps the bare URL, 2+ use /page/N. */
export function categoryPageHref(locale: Locale, slug: string, page: number): string {
  return page > 1 ? `/${locale}/${slug}/page/${page}` : categoryHref(locale, slug);
}

export const authorHref = (locale: Locale, slug: string) => `/${locale}/authors/${slug}`;

export function searchHref(locale: Locale, params?: Record<string, string>): string {
  const qs = params ? new URLSearchParams(params).toString() : "";
  return `/${locale}/search${qs ? `?${qs}` : ""}`;
}

/** Static page like /about → /km/about. */
export const staticHref = (locale: Locale, path: string) => `/${locale}${path}`;

/** The other edition's URL for the current path (language switcher). */
export function alternateLocalePath(pathname: string, target: Locale): string {
  const rest = pathname.replace(/^\/(?:km|en)(?=\/|$)/, "");
  return `/${target}${rest === "/" ? "" : rest}`;
}
