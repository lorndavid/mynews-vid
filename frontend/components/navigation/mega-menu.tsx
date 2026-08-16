"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { ArticleImage } from "@/components/ui/article-image";
import { Container } from "@/components/ui/container";
import { t } from "@/lib/i18n";
import type { ArticleImage as ArticleImageType, Locale } from "@/lib/types";

export interface MegaStory {
  slug: string;
  title: string;
  href: string;
  time: string;
  image?: ArticleImageType;
}

export interface MegaSection {
  slug: string;
  name: string;
  href: string;
  children: Array<{ slug: string; name: string; href: string }>;
  featured?: MegaStory;
  recent: MegaStory[];
}

export interface NavItem {
  key: string;
  label: string;
  href: string;
  /** Sections with subcategories / stories get an editorial mega panel. */
  mega?: MegaSection;
  /** Shown only on xl+ inline; lives in "More" below that. */
  overflow?: boolean;
}

export type OpenSource = "hover" | "click" | "keyboard";

function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(?:km|en)(?=\/|$)/, "") || "/";
}

/** Mega panel: full-width editorial discovery panel rendered under the header. */
export function MegaPanel({
  section,
  locale,
  panelRef,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: {
  section: MegaSection;
  locale: Locale;
  panelRef?: React.Ref<HTMLDivElement>;
  onClose: () => void;
  /** Keep the panel open while the cursor is over it (cancels close timer). */
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const hasChildren = section.children.length > 0;

  return (
    <div
      ref={panelRef}
      role="region"
      aria-label={section.name}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="animate-menu-in absolute inset-x-0 top-full"
    >
      <div className="border-b border-line bg-surface shadow-card-hover">
        <Container className="grid gap-8 py-6 lg:grid-cols-12">
          {/* Links column */}
          <div className={cn("min-w-0", hasChildren ? "lg:col-span-4" : "lg:col-span-3")}>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-h3">{section.name}</h2>
              <Link
                href={section.href}
                onClick={onClose}
                className="group inline-flex shrink-0 items-center gap-1 text-caption font-semibold text-accent hover:underline underline-offset-4"
              >
                {t(locale, "nav.all")}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>

            {hasChildren ? (
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
                {section.children.map((child) => (
                  <li key={child.slug}>
                    <Link
                      href={child.href}
                      onClick={onClose}
                      className="group/link inline-flex items-baseline gap-1.5 text-[0.9375rem] font-medium text-ink-soft transition-colors hover:text-accent"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 translate-y-[-2px] rounded-full bg-line-strong transition-colors group-hover/link:bg-accent"
                      />
                      {child.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 max-w-xs text-body-sm text-muted">{t(locale, "nav.exploreSection")}</p>
            )}
          </div>

          {/* Featured story */}
          {section.featured && (
            <div className="lg:col-span-5">
              <p className="text-kicker mb-2.5 text-muted">{t(locale, "nav.featured")}</p>
              <Link href={section.featured.href} onClick={onClose} className="group flex gap-4">
                {section.featured.image && (
                  <div className="w-44 shrink-0 overflow-hidden rounded-sm">
                    <ArticleImage
                      image={section.featured.image}
                      alt={section.featured.image.alt[locale]}
                      sizes="176px"
                      className="aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="text-h4 leading-snug text-ink transition-colors group-hover:text-accent">
                    {section.featured.title}
                  </h3>
                  <p className="mt-1.5 text-caption text-faint">{section.featured.time}</p>
                </div>
              </Link>
            </div>
          )}

          {/* Recent stories */}
          <div className={cn("min-w-0", section.featured ? "lg:col-span-3" : "lg:col-span-4")}>
            <p className="text-kicker mb-2.5 text-muted">{t(locale, "latest.title")}</p>
            <ol className="space-y-2.5">
              {section.recent.slice(0, 4).map((story, i) => (
                <li key={story.slug}>
                  <Link href={story.href} onClick={onClose} className="group/story flex items-baseline gap-2.5">
                    <span
                      aria-hidden="true"
                      className="font-serif text-lg font-bold leading-none text-line-strong transition-colors group-hover/story:text-accent"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.9375rem] font-medium leading-snug text-ink-soft transition-colors group-hover/story:text-accent line-clamp-2">
                      {story.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </div>
  );
}

/**
 * Desktop navigation with editorial mega panels. Interaction model:
 * hover opens, click toggles, and the panel stays open while the cursor
 * remains anywhere in the header (nav row or panel — the close timer is
 * owned by the header). Escape / outside-click closes, Enter opens from
 * keyboard with focus moved into the panel. All destinations are plain
 * links. The panel itself is rendered by the header (full-width, under
 * the row).
 */
export function MegaMenu({
  items,
  locale,
  open,
  onOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: {
  items: NavItem[];
  locale: Locale;
  open: string | null;
  onOpen: (key: string | null, source: OpenSource) => void;
  onClose: () => void;
  /** Cancel the pending close (cursor entered the nav row / panel). */
  onMouseEnter: () => void;
  /** Schedule a close when the cursor leaves the nav row / panel. */
  onMouseLeave: () => void;
}) {
  const pathname = usePathname();

  const overflowItems = items.filter((i) => i.overflow);
  const inlineItems = items.filter((i) => !i.overflow);

  // Close the panel when navigating.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const isActive = (href: string) => {
    const strippedPath = stripLocale(pathname);
    const strippedHref = stripLocale(href);
    if (strippedHref === "/") return strippedPath === "/";
    return strippedPath === strippedHref || strippedPath.startsWith(`${strippedHref}/`);
  };

  const linkCls = (item: NavItem, isButton = false) =>
    cn(
      "rounded-sm px-3 py-2 text-[0.9375rem] font-bold transition-colors",
      isActive(item.href)
        ? "text-ink underline decoration-accent decoration-2 underline-offset-8 dark:text-ink-soft"
        : "text-muted hover:text-ink dark:hover:text-ink-soft",
      isButton && open === item.key && "text-ink dark:text-ink-soft",
    );

  const openPanel = (item: NavItem, source: OpenSource) => {
    if (!item.mega) return;
    onOpen(item.key, source);
  };

  const renderItem = (item: NavItem) => {
    if (!item.mega) {
      return (
        <Link key={item.key} href={item.href} className={linkCls(item)}>
          {item.label}
        </Link>
      );
    }
    return (
      <div
        key={item.key}
        className="relative"
        onMouseEnter={() => {
          onMouseEnter();
          openPanel(item, "hover");
        }}
        onMouseLeave={onMouseLeave}
      >
        <button
          type="button"
          onClick={() => onOpen(item.key, "click")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpen(item.key, "keyboard");
            } else if (e.key === "ArrowDown" && open === item.key) {
              e.preventDefault();
              onOpen(item.key, "keyboard");
            }
          }}
          aria-expanded={open === item.key}
          aria-haspopup="true"
          className={cn(linkCls(item, true), "inline-flex items-center gap-0.5")}
        >
          {item.label}
          <ChevronDown
            className={cn("size-3.5 transition-transform duration-200", open === item.key && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      </div>
    );
  };

  return (
    <nav aria-label="Primary" className="hidden items-center lg:flex">
      {inlineItems.map(renderItem)}

      {overflowItems.length > 0 && (
        <div
          className="relative"
          onMouseEnter={() => {
            onMouseEnter();
            onOpen("more", "hover");
          }}
          onMouseLeave={onMouseLeave}
        >
          <button
            type="button"
            onClick={() => onOpen("more", "click")}
            aria-expanded={open === "more"}
            aria-haspopup="true"
            className={cn(
              "inline-flex items-center gap-0.5 rounded-sm px-3 py-2 text-[0.9375rem] font-bold transition-colors",
              open === "more" ? "text-ink dark:text-ink-soft" : "text-muted hover:text-ink dark:hover:text-ink-soft",
            )}
          >
            {t(locale, "nav.more")}
            <ChevronDown className={cn("size-3.5 transition-transform", open === "more" && "rotate-180")} aria-hidden="true" />
          </button>
        </div>
      )}

    </nav>
  );
}

/**
 * Build the "More" mega panel from the overflow nav items: a simple grid
 * of section links (with subcategory links where available).
 */
function buildMoreSection(overflowItems: NavItem[], label: string): MegaSection {
  return {
    slug: "more",
    name: label,
    href: "",
    children: overflowItems.map((item) => ({
      slug: item.key,
      name: item.label,
      href: item.href,
    })),
    recent: [],
  };
}

export { buildMoreSection };
