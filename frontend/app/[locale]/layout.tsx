import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_Khmer, Noto_Serif_Khmer, Source_Serif_4 } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/header";
import { LiveTicker } from "@/components/news/live-ticker";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/ui/back-to-top";
import { JsonLd } from "@/components/seo/json-ld";
import { isLocale } from "@/lib/locale-shared";
import { site } from "@/lib/site";
import { baseMetadata, organizationJsonLd, webSiteJsonLd } from "@/lib/seo";
import type { Locale } from "@/lib/types";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sourceSerif = Source_Serif_4({ variable: "--font-source-serif", subsets: ["latin"], display: "swap" });
const notoKhmer = Noto_Sans_Khmer({ variable: "--font-noto-khmer", subsets: ["khmer"], display: "swap" });
const notoKhmerSerif = Noto_Serif_Khmer({ variable: "--font-noto-khmer-serif", subsets: ["khmer"], display: "swap" });

/** Both editions are statically pre-rendered. */
export function generateStaticParams() {
  return [{ locale: "km" }, { locale: "en" }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return baseMetadata(isLocale(locale) ? locale : "km");
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f4" },
    { media: "(prefers-color-scheme: dark)", color: "#14120e" },
  ],
};

/**
 * Sets the dark class before first paint, respecting a saved preference
 * (light | dark | system) and falling back to prefers-color-scheme.
 * Rendered as a plain head script; `suppressHydrationWarning` on <html>
 * covers the class React applies on the client (the class itself is not
 * part of the visible markup).
 */
const themeInitScript = `(function(){try{var s=localStorage.getItem("sovann_theme");var m=window.matchMedia("(prefers-color-scheme: dark)");var dark=s? s==="dark" ? true : s==="light" ? false : m.matches : m.matches;if(dark)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "km";
  if (!isLocale(raw)) notFound();

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable} ${notoKhmer.variable} ${notoKhmerSerif.variable} antialiased`}
    >
      <head>
        {/* Pre-paint theme bootstrap — runs before hydration, so no theme flash. */}
        <script id="theme-init" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          {locale === "km" ? "រំលងទៅខ្លឹមសារសំខាន់" : "Skip to main content"}
        </a>
        <Header locale={locale} />
        <LiveTicker locale={locale} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} />
        <BackToTop locale={locale} />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={webSiteJsonLd()} />
      </body>
    </html>
  );
}
