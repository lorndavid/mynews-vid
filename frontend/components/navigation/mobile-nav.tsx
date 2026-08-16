"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { categoryHref } from "@/lib/links";
import { subcategoriesByParent } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { LiveClock } from "./live-clock";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export interface MobileNavItem {
  href: string;
  label: string;
  key: string;
  sectionSlug?: string; // parent section for subcategory links
}

/**
 * Mobile / tablet navigation sheet: role=dialog, Esc & backdrop close,
 * scroll lock, focus moved into the panel on open. Sections with
 * subcategories collapse into accordions (the active section starts open).
 * The list is grouped: "Sections" (news sections, with accordions) then
 * "More" (the rest of the site — search, authors, video, about…).
 */
export function MobileNav({ items, moreItems = [], locale }: { items: MobileNavItem[]; moreItems?: MobileNavItem[]; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the sheet on navigation; re-seed accordions with the active section open.
  useEffect(() => {
    setOpen(false);
    setExpanded({});
  }, [pathname]);

  const isActive = (href: string) => {
    const strippedPath = pathname.replace(/^\/(?:km|en)(?=\/|$)/, "") || "/";
    const strippedHref = href.replace(/^\/(?:km|en)(?=\/|$)/, "") || "/";
    if (strippedHref === "/") return strippedPath === "/";
    return strippedPath === strippedHref || strippedPath.startsWith(`${strippedHref}/`);
  };

  const sections = items.filter((i) => i.sectionSlug);
  const other = items.filter((i) => !i.sectionSlug);

  const rowCls = (active: boolean) =>
    cn(
      "flex items-center justify-between gap-1 rounded-md px-3 py-2.5 text-[0.9375rem] font-semibold transition-colors",
      active ? "bg-accent-soft text-accent" : "text-ink hover:bg-ink/[0.04]",
    );

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label={t(locale, "nav.menu")}
        className="lg:hidden"
      >
        <Menu className="size-5" />
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t(locale, "nav.menu")}>
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] dark:bg-black/60"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={panelRef}
            className="animate-menu-in absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-surface shadow-card-hover"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <span className="font-serif text-lg font-bold text-ink">សូវ៉ាន់ · SOVANN</span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setOpen(false)}
                aria-label={t(locale, "nav.close")}
              >
                <X className="size-5" />
              </Button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <p className="text-kicker px-3 pb-1.5 pt-1 text-faint">{t(locale, "nav.sections")}</p>
              {other.map((item) => (
                <Link key={item.key} href={item.href} className={rowCls(isActive(item.href))}>
                  {item.label}
                </Link>
              ))}

              {sections.map((item) => {
                const subs = item.sectionSlug ? subcategoriesByParent[item.sectionSlug] : undefined;
                const active = isActive(item.href);
                const isOpen = expanded[item.key] ?? active;
                const subId = `mnav-subs-${item.key}`;
                return (
                  <div key={item.key} className="mt-0.5">
                    <div className="flex items-center gap-0.5">
                      <Link href={item.href} className={cn(rowCls(active), "flex-1")}>
                        {item.label}
                      </Link>
                      {subs && subs.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setExpanded((s) => ({ ...s, [item.key]: !(s[item.key] ?? active) }))}
                          aria-expanded={isOpen}
                          aria-controls={subId}
                          aria-label={`${item.label} ${t(locale, "nav.more")}`}
                          className="flex size-10 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
                        >
                          <ChevronDown
                            className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                    {subs && subs.length > 0 && (
                      <ul
                        id={subId}
                        className={cn(
                          "ml-4 space-y-0.5 border-l border-line pl-3 transition-opacity duration-200",
                          isOpen ? "opacity-100" : "hidden",
                        )}
                      >
                        {subs.map((sub) => (
                          <li key={sub.slug}>
                            <Link
                              href={categoryHref(locale, sub.slug)}
                              className="block rounded-md px-2.5 py-2 text-[0.875rem] text-muted transition-colors hover:text-accent"
                            >
                              {sub.name[locale]}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}

              {moreItems.length > 0 && (
                <>
                  <p className="text-kicker px-3 pb-1.5 pt-4 text-faint">{t(locale, "nav.more")}</p>
                  {moreItems.map((item) => (
                    <Link key={item.key} href={item.href} className={rowCls(isActive(item.href))}>
                      {item.label}
                    </Link>
                  ))}
                </>
              )}
            </nav>

            <div className="space-y-3 border-t border-line px-5 py-3.5 safe-bottom">
              <div className="flex items-center justify-between">
                <LanguageSwitcher locale={locale} />
                <ThemeToggle locale={locale} />
              </div>
              <div className="flex justify-between border-t border-line pt-3">
                <LiveClock locale={locale} variant="topbar" />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
