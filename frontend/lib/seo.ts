import type { Metadata } from "next";
import { site, SITE_URL } from "./site";
import { getAuthor, getCategory } from "./data";
import type { Article, Author, Category, Locale } from "./types";

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function languageAlternates(locale: Locale, path: string) {
  const base = path.replace(/^\/(?:km|en)(?=\/|$)/, "");
  return {
    km: absoluteUrl(`/km${base}`),
    en: absoluteUrl(`/en${base}`),
    "x-default": absoluteUrl(`/km${base}`),
  };
}

/* ------------------------------------------------------------------ */
/*  Metadata builders                                                  */
/* ------------------------------------------------------------------ */

export function baseMetadata(locale: Locale): Metadata {
  return {
    title: {
      default: `${site.name} — ${site.tagline[locale]}`,
      template: `%s — ${site.name}`,
    },
    description: site.description[locale],
    alternates: {
      canonical: absoluteUrl(`/${locale}`),
      languages: { km: absoluteUrl("/km"), en: absoluteUrl("/en"), "x-default": absoluteUrl("/km") },
      types: {
        "application/rss+xml": absoluteUrl("/rss.xml"),
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${site.name} — ${site.tagline[locale]}`,
      description: site.description[locale],
      url: absoluteUrl(`/${locale}`),
      locale: locale === "km" ? "km_KH" : "en_US",
      images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} — ${site.tagline[locale]}`,
      description: site.description[locale],
      images: [absoluteUrl("/og.png")],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

export function articleMetadata(article: Article, locale: Locale): Metadata {
  const path = `/${locale}/article/${article.slug}`;
  const category = getCategory(article.category);
  return {
    title: article.title[locale],
    description: article.excerpt[locale],
    alternates: { canonical: path, languages: languageAlternates(locale, path) },
    openGraph: {
      type: "article",
      title: article.title[locale],
      description: article.excerpt[locale],
      url: absoluteUrl(path),
      siteName: site.name,
      locale: locale === "km" ? "km_KH" : "en_US",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      authors: [getAuthor(article.author)?.name ?? ""].filter(Boolean),
      section: category?.name[locale] ?? undefined,
      images: [
        { url: article.featuredImage.src, width: article.featuredImage.width, height: article.featuredImage.height, alt: article.featuredImage.alt[locale] },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title[locale],
      description: article.excerpt[locale],
      images: [article.featuredImage.src],
    },
  };
}

export function categoryMetadata(category: Category, locale: Locale): Metadata {
  const path = `/${locale}/${category.slug}`;
  return {
    title: category.name[locale],
    description: category.description[locale],
    alternates: { canonical: path, languages: languageAlternates(locale, path) },
    openGraph: {
      type: "website",
      title: `${category.name[locale]} — ${site.name}`,
      description: category.description[locale],
      url: absoluteUrl(path),
      siteName: site.name,
      locale: locale === "km" ? "km_KH" : "en_US",
    },
  };
}

export function authorMetadata(author: Author, locale: Locale): Metadata {
  const path = `/${locale}/authors/${author.slug}`;
  return {
    title: author.name,
    description: author.bio[locale],
    alternates: { canonical: path, languages: languageAlternates(locale, path) },
    openGraph: {
      type: "profile",
      title: author.name,
      description: author.bio[locale],
      url: absoluteUrl(path),
      siteName: site.name,
      locale: locale === "km" ? "km_KH" : "en_US",
    },
  };
}

export function staticPageMetadata(title: string, description: string, path: string, locale: Locale): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, languages: languageAlternates(locale, path) },
    openGraph: {
      type: "website",
      title: `${title} — ${site.name}`,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  JSON-LD builders (Article / NewsArticle, BreadcrumbList, …)        */
/* ------------------------------------------------------------------ */

export function articleJsonLd(article: Article, locale: Locale) {
  const author = getAuthor(article.author);
  const category = getCategory(article.category);
  const isOpinion = article.type === "opinion";

  return {
    "@context": "https://schema.org",
    "@type": isOpinion ? "OpinionNewsArticle" : "NewsArticle",
    headline: article.title[locale],
    description: article.excerpt[locale],
    image: [article.featuredImage.src],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: author
      ? { "@type": "Person", name: author.name, url: absoluteUrl(`/${locale}/authors/${author.slug}`) }
      : undefined,
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.svg") },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/${locale}/article/${article.slug}`) },
    articleSection: category?.name[locale],
    inLanguage: locale,
  };
}

export function breadcrumbJsonLd(locale: Locale, items: Array<{ name: string; item?: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.item ? { item: absoluteUrl(`/${locale}${item.item === "/" ? "" : item.item}`) } : {}),
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: site.name,
    alternateName: site.nameKhmer,
    url: SITE_URL,
    logo: absoluteUrl("/logo.svg"),
    foundingDate: "2014",
    areaServed: "KH",
    publishingPrinciples: absoluteUrl("/km/editorial-policy"),
    contactPoint: { "@type": "ContactPoint", contactType: "newsroom", email: "newsroom@sovann.example" },
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/km/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function collectionPageJsonLd(category: Category, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name[locale],
    description: category.description[locale],
    url: absoluteUrl(`/${locale}/${category.slug}`),
    isPartOf: { "@type": "WebSite", name: site.name, url: SITE_URL },
  };
}

export function authorJsonLd(author: Author, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    alternateName: author.nameKhmer,
    jobTitle: author.role[locale],
    description: author.bio[locale],
    url: absoluteUrl(`/${locale}/authors/${author.slug}`),
    ...(author.social?.facebook ? { sameAs: [author.social.facebook] } : {}),
  };
}
