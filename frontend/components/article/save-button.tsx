"use client";

import { useEffect, useRef, useState } from "react";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const STORAGE_KEY = "sovann_saved";

/**
 * Save-to-read-later. Stored in localStorage for the logged-out state;
 * swap for an authenticated API call when accounts arrive.
 */
export function SaveButton({ slug, locale, label = true }: { slug: string; locale: Locale; label?: boolean }) {
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [popped, setPopped] = useState(false);
  const popTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
    try {
      const list: string[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      setSaved(list.includes(slug));
    } catch {
      /* ignore */
    }
  }, [slug]);

  useEffect(() => () => {
    if (popTimer.current) clearTimeout(popTimer.current);
  }, []);

  function toggle() {
    try {
      const list: string[] = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      const next = saved ? list.filter((s) => s !== slug) : [...list, slug];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSaved(!saved);
      setPopped(true);
      if (popTimer.current) clearTimeout(popTimer.current);
      popTimer.current = setTimeout(() => setPopped(false), 380);
    } catch {
      /* ignore */
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? t(locale, "save.remove") : t(locale, "save.save")}
      className={cn("gap-1.5", saved && "border-accent text-accent hover:border-accent hover:text-accent")}
    >
      <Bookmark
        className={cn("size-4 transition-colors", saved && "fill-current", popped && "animate-pop")}
        aria-hidden="true"
      />
      {label && <span>{saved ? t(locale, "save.saved") : t(locale, "save.save")}</span>}
    </Button>
  );
}
