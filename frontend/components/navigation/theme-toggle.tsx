"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

type ThemePref = "light" | "dark" | "system";
const STORAGE_KEY = "sovann_theme";
const PREFERS_DARK = "(prefers-color-scheme: dark)";

function applyTheme(pref: ThemePref) {
  const dark = pref === "dark" || (pref === "system" && window.matchMedia(PREFERS_DARK).matches);
  document.documentElement.classList.toggle("dark", dark);
}

/**
 * Theme switcher: compact popover with Light / Dark / System. Persists the
 * choice (matching the pre-paint init script in the root layout) and keeps
 * the icon in sync with the effective theme.
 */
export function ThemeToggle({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [pref, setPref] = useState<ThemePref>("system");
  const [effectiveDark, setEffectiveDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = (localStorage.getItem(STORAGE_KEY) as ThemePref | null) ?? "system";
    setPref(saved);
    setEffectiveDark(document.documentElement.classList.contains("dark"));
    setMounted(true);
    const mq = window.matchMedia(PREFERS_DARK);
    const onChange = () => {
      if (pref === "system") setEffectiveDark(mq.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  function choose(next: ThemePref) {
    setPref(next);
    applyTheme(next);
    setEffectiveDark(document.documentElement.classList.contains("dark"));
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode etc. */
    }
    setOpen(false);
  }

  const options: Array<{ value: ThemePref; label: string; Icon: typeof Sun }> = [
    { value: "light", label: t(locale, "theme.light"), Icon: Sun },
    { value: "dark", label: t(locale, "theme.dark"), Icon: Moon },
    { value: "system", label: t(locale, "theme.system"), Icon: Monitor },
  ];

  const CurrentIcon = mounted ? (effectiveDark ? Moon : Sun) : Moon;

  return (
    <div ref={ref} className="relative">
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t(locale, "theme.toggle")}
        title={t(locale, "theme.toggle")}
        className="text-ink-soft"
      >
        <CurrentIcon className="size-[18px]" />
      </Button>

      {open && (
        <div
          role="menu"
          aria-label={t(locale, "theme.mode")}
          className="animate-menu-in absolute right-0 top-full z-50 mt-2 w-40 rounded-md border border-line bg-surface p-1 shadow-card-hover"
        >
          <p className="text-kicker px-2.5 pt-2 pb-1 text-faint">{t(locale, "theme.mode")}</p>
          {options.map(({ value, label, Icon }) => {
            const selected = pref === value;
            return (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => choose(value)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-sm px-2.5 py-2 text-[0.875rem] font-medium transition-colors",
                  selected ? "bg-accent-soft text-accent" : "text-ink-soft hover:bg-ink/[0.04]",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
                {selected && <Check className="ml-auto size-4" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
