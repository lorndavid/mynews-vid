"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { homeHref } from "@/lib/links";
import { t } from "@/lib/i18n";
import { Container } from "@/components/ui/container";
import { MegaMenu, MegaPanel, buildMoreSection, type NavItem, type OpenSource } from "@/components/navigation/mega-menu";
import { MobileNav, type MobileNavItem } from "@/components/navigation/mobile-nav";
import { LanguageSwitcher } from "@/components/navigation/language-switcher";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LiveClock } from "@/components/navigation/live-clock";
import { SiteLogo } from "@/components/brand/site-logo";
import { useSiteConfig } from "@/lib/api/siteConfig";
import type { Locale } from "@/lib/types";

/**
 * Two-tier header:
 *  - a slim top utility bar with the live date/time on the left and the
 *    theme + language controls on the right. It collapses away as soon as
 *    the reader scrolls down, so only the clean main nav remains while
 *    reading.
 *  - the main sticky nav row below it stays pinned at the top at all
 *    times: brand, sections and search are always one glance away.
 * The full-width mega panel renders under the header as an overlay, so
 * opening it never shifts the page layout.
 */
export function SiteHeader({
  locale,
  navItems,
  mobileItems,
  moreItems = [],
}: {
  locale: Locale;
  navItems: NavItem[];
  mobileItems: MobileNavItem[];
  /** Extra site-wide links (search, authors, video, about…) shown under "More". */
  moreItems?: MobileNavItem[];
}) {
  const config = useSiteConfig();
  const [topHidden, setTopHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [focusPanel, setFocusPanel] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // The panel stays open while the cursor is inside the header (nav row or
  // panel). Leaving the header schedules a close so the panel does not
  // auto-collapse under the cursor; entering anywhere cancels it.
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  // Collapse the utility bar on real downward scroll; restore it on scroll
  // up (rAF-throttled, transform/height based — never hides the main nav).
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const dir = y > lastY.current ? "down" : "up";
        lastY.current = y;
        setTopHidden(dir === "down" && y > 64);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Keep the utility bar visible while the mega panel or mobile menu is open.
  useEffect(() => {
    if (open) setTopHidden(false);
  }, [open]);

  const openPanel = (key: string | null, source: OpenSource) => {
    setOpen(key);
    setFocusPanel(source === "keyboard");
  };

  // Focus the first panel link when opened from the keyboard.
  useEffect(() => {
    if (open && focusPanel) {
      setFocusPanel(false);
      const t = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [open, focusPanel]);

  // Escape closes the panel; clicking outside closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  const activeSection = open === "more" ? buildMoreSection(navItems.filter((i) => i.overflow), t(locale, "nav.more")) : navItems.find((i) => open === i.key)?.mega;

  return (
    <header
      ref={headerRef}
      onMouseEnter={cancelClose}
      onMouseLeave={scheduleClose}
      className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md motion-reduce:transition-none"
    >
      {/* Top utility bar — date/time left, theme + language right. Collapses
          on downward scroll so only the main nav remains while reading. */}
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
          topHidden ? "grid-rows-[0fr]" : "grid-rows-[1fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-b border-line bg-paper">
            <Container className="flex h-9 items-center justify-between gap-3 sm:gap-4">
              <LiveClock locale={locale} variant="topbar" />
              <div className="flex shrink-0 items-center gap-1.5">
                <ThemeToggle locale={locale} />
                {/* Language switcher visibility is admin-controlled (site config). */}
                {config?.language.showLanguageSwitcher !== false && <LanguageSwitcher locale={locale} />}
              </div>
            </Container>
          </div>
        </div>
      </div>

      {/* Main sticky nav row — brand, sections, search. Stays pinned at all times. */}
      <div className="border-b border-line shadow-header">
        <Container className="flex h-[3.75rem] items-center justify-between gap-2 sm:h-[4.5rem]">
          <div className="flex min-w-0 items-center gap-0.5 sm:gap-1.5">
            <MobileNav items={mobileItems} moreItems={moreItems} locale={locale} />
            <Link href={homeHref(locale)} className="group flex items-center rounded-sm" aria-label="Sovann — home">
              <SiteLogo locale={locale} />
            </Link>
          </div>

          <MegaMenu
            items={navItems}
            locale={locale}
            open={open}
            onOpen={openPanel}
            onClose={() => setOpen(null)}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          />

          <div className="flex shrink-0 items-center gap-0.5">
            <SearchOverlay locale={locale} />
          </div>
        </Container>

        {activeSection && (
          <MegaPanel
            section={activeSection}
            locale={locale}
            panelRef={panelRef}
            onClose={() => setOpen(null)}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          />
        )}
      </div>
    </header>
  );
}
