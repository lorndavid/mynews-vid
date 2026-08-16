import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale, LOCALE_COOKIE } from "@/lib/locale-shared";

const LOCALE_COOKIE_ATTRS = { path: "/", maxAge: 31536000, sameSite: "lax" as const };

/**
 * Locale routing:
 *  - `/` and un-prefixed paths redirect to the preferred edition (cookie →
 *    Accept-Language → default), so `/km` and `/en` stay the canonical URLs.
 *  - Prefixed paths just record the choice in a cookie for future root visits.
 * File routes (sitemap.xml, robots.txt, rss.xml, news-sitemap.xml, assets)
 * are excluded via the matcher and never redirected.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (!isLocale(firstSegment)) {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const acceptLanguage = request.headers.get("accept-language") ?? "";
    const preferred = isLocale(cookieLocale)
      ? cookieLocale
      : acceptLanguage.toLowerCase().startsWith("en")
        ? "en"
        : DEFAULT_LOCALE;

    const url = request.nextUrl.clone();
    url.pathname = `/${preferred}${pathname === "/" ? "" : pathname}`;
    const response = NextResponse.redirect(url);
    response.cookies.set(LOCALE_COOKIE, preferred, LOCALE_COOKIE_ATTRS);
    return response;
  }

  const response = NextResponse.next();
  if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
    response.cookies.set(LOCALE_COOKIE, firstSegment, LOCALE_COOKIE_ATTRS);
  }
  return response;
}

export const config = {
  // Run on all paths except Next internals, the search API and file routes
  // (anything with a dot — sitemap.xml, robots.txt, rss.xml, images, fonts).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
