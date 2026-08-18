"use client";

import { useEffect, useState } from "react";
import { apiFetch, API_ENABLED } from "./client";

/* ── Types (mirror of GET /api/v1/site/config) ─────────────────────── */

export interface LogoInfo {
  url: string;
  mediaId?: string | null;
  width?: number;
  height?: number;
  mimeType?: string;
  size?: number;
}

export interface SiteConfig {
  branding: { logo: LogoInfo | null; darkLogo: LogoInfo | null; faviconUrl: string | null; logoText: string };
  theme: {
    preset: string;
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    surfaceColor: string;
    textColor: string;
    mutedColor: string;
    borderColor: string;
  };
  language: { defaultLanguage: string; supportedLanguages: string[]; showLanguageSwitcher: boolean };
  ticker: {
    enabled: boolean;
    speed: number;
    direction: "left" | "right";
    pauseOnHover: boolean;
    pauseOnFocus: boolean;
    label: { en: string; km: string };
  };
}

/* ── Fetch once per session (module-cached) ────────────────────────── */

let configPromise: Promise<SiteConfig | null> | null = null;

export function getSiteConfig(): Promise<SiteConfig | null> {
  if (!API_ENABLED) return Promise.resolve(null);
  if (!configPromise) {
    configPromise = apiFetch<SiteConfig>("/site/config").catch(() => null);
  }
  return configPromise;
}

/* ── Theme → CSS variables ──────────────────────────────────────────── */

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

/** Mix `a` into `b` by weight (0..1) and return a #rrggbb string. */
function mix(hexA: string, hexB: string, weight: number): string {
  const parse = (hex: string) => {
    const h = hex.replace("#", "");
    const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
    return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
  };
  const [ar, ag, ab] = parse(hexA);
  const [br, bg, bb] = parse(hexB);
  const toHex = (n: number) => clampByte(n).toString(16).padStart(2, "0");
  return `#${toHex(ar * weight + br * (1 - weight))}${toHex(ag * weight + bg * (1 - weight))}${toHex(ab * weight + bb * (1 - weight))}`;
}

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/**
 * Apply the admin-chosen palette to the page's CSS variables.
 *
 * Brand colors (accent) apply in both light and dark mode. Surface/text
 * colors apply in light mode; in dark mode the site's designed dark
 * palette stays (so the theme toggle still works), while the brand accent
 * remains consistent.
 */
export function applySiteTheme(theme: SiteConfig["theme"], isDark: boolean): void {
  const root = document.documentElement;
  const set = (k: string, v: string) => root.style.setProperty(k, v);
  const unset = (k: string) => root.style.removeProperty(k);

  set("--accent", theme.primaryColor);
  set("--accent-strong", theme.secondaryColor);
  set("--on-accent", luminance(theme.primaryColor) > 0.5 ? "#1d1a16" : "#fffaf5");
  set("--accent-soft", mix(theme.primaryColor, theme.backgroundColor, 0.16));

  if (isDark) {
    // Keep the designed dark surfaces; only the accent follows the brand.
    for (const k of ["--paper", "--surface", "--surface-raised", "--ink", "--ink-soft", "--muted", "--faint", "--line", "--line-strong"]) unset(k);
  } else {
    set("--paper", theme.backgroundColor);
    set("--surface", theme.surfaceColor);
    set("--surface-raised", theme.surfaceColor);
    set("--ink", theme.textColor);
    set("--ink-soft", mix(theme.textColor, theme.backgroundColor, 0.78));
    set("--muted", theme.mutedColor);
    set("--faint", mix(theme.textColor, theme.backgroundColor, 0.55));
    set("--line", theme.borderColor);
    set("--line-strong", mix(theme.borderColor, theme.textColor, 0.65));
  }
}

/* ── Hook ───────────────────────────────────────────────────────────── */

/** Load the site config once and keep the theme tokens applied. */
export function useSiteConfig(): SiteConfig | null {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    let active = true;
    let observer: MutationObserver | null = null;

    const apply = (cfg: SiteConfig) => {
      if (!active) return;
      setConfig(cfg);
      applySiteTheme(cfg.theme, document.documentElement.classList.contains("dark"));
      // Re-apply when the user toggles dark mode.
      if (!observer) {
        observer = new MutationObserver(() => applySiteTheme(cfg.theme, document.documentElement.classList.contains("dark")));
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      }
    };

    getSiteConfig().then((cfg) => {
      if (cfg) apply(cfg);
    });

    return () => {
      active = false;
      observer?.disconnect();
    };
  }, []);

  return config;
}
