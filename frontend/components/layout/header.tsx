import { t } from "@/lib/i18n";
import { articleHref, categoryHref, homeHref, staticHref } from "@/lib/links";
import { formatFeedTime } from "@/lib/dates";
import { fetchNavData } from "@/lib/api/data";
import { SiteHeader } from "./site-header";
import type { NavItem, MegaSection, MegaStory } from "@/components/navigation/mega-menu";
import type { MobileNavItem } from "@/components/navigation/mobile-nav";
import type { Locale } from "@/lib/types";

/** Sections shown inline on the desktop nav; the rest live in "More". */
const INLINE_COUNT = 4;

function buildMegaSection(locale: Locale, category: { slug: string; name: { en: string; km: string } }, subs: Array<{ slug: string; name: { en: string; km: string } }>, stories: Array<{ slug: string; title: { en: string; km: string }; publishedAt: string; featuredImage?: unknown }>): MegaSection {
  const name = category.name[locale];
  const href = categoryHref(locale, category.slug);

  const children = subs.map((s) => ({
    slug: s.slug,
    name: s.name[locale],
    href: categoryHref(locale, s.slug),
  }));

  const toStory = (a: (typeof stories)[number]): MegaStory => ({
    slug: a.slug,
    title: a.title[locale],
    href: articleHref(locale, a.slug),
    time: formatFeedTime(a.publishedAt, locale),
    image: a.featuredImage as MegaStory["image"],
  });

  return {
    slug: category.slug,
    name,
    href,
    children,
    featured: stories[0] ? toStory(stories[0]) : undefined,
    recent: stories.slice(0, 4).map(toStory),
  };
}

export async function Header({ locale }: { locale: Locale }) {
  const { topLevels, subcategories, sections } = await fetchNavData();
  const storiesBySlug = new Map(sections.map((s) => [s.category.slug, s.articles]));
  const subsByParent = new Map<string, typeof subcategories>();
  for (const c of topLevels) {
    subsByParent.set(c.slug, []);
  }
  for (const sub of subcategories) {
    if (sub.parent) {
      const list = subsByParent.get(sub.parent) ?? [];
      list.push(sub);
      subsByParent.set(sub.parent, list);
    }
  }

  const navItems: NavItem[] = [
    { key: "home", label: t(locale, "nav.home"), href: homeHref(locale) },
    ...topLevels.map((c, i) => ({
      key: c.slug,
      label: c.name[locale],
      href: categoryHref(locale, c.slug),
      mega: buildMegaSection(locale, c, subsByParent.get(c.slug) ?? [], storiesBySlug.get(c.slug) ?? []),
      overflow: i >= INLINE_COUNT,
    })),
  ];

  const mobileItems = [
    { href: homeHref(locale), label: t(locale, "nav.home"), key: "home" },
    ...topLevels.map((c) => ({
      href: categoryHref(locale, c.slug),
      label: c.name[locale],
      key: c.slug,
      sectionSlug: c.slug,
    })),
  ];

  // The rest of the site — utility pages every reader may want from the menu.
  const moreItems: MobileNavItem[] = [
    { href: `/${locale}/search`, label: t(locale, "nav.search"), key: "search" },
    { href: staticHref(locale, "/authors"), label: t(locale, "authors.title"), key: "authors" },
    { href: staticHref(locale, "/video"), label: t(locale, "video.section"), key: "video" },
    { href: staticHref(locale, "/saved"), label: t(locale, "saved.title"), key: "saved" },
    { href: staticHref(locale, "/about"), label: t(locale, "footer.about"), key: "about" },
    { href: staticHref(locale, "/contact"), label: t(locale, "footer.contact"), key: "contact" },
    { href: staticHref(locale, "/advertise"), label: t(locale, "footer.advertise"), key: "advertise" },
  ];

  return <SiteHeader locale={locale} navItems={navItems} mobileItems={mobileItems} moreItems={moreItems} />;
}
