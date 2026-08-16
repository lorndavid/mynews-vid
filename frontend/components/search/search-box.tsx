"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { t } from "@/lib/i18n";
import { searchHref } from "@/lib/links";
import type { Locale } from "@/lib/types";

/**
 * Search input with debounce: updates ?q= in the URL (server-rendered
 * results follow). Debounce behaviour is ready for API integration.
 */
export function SearchBox({ locale, autoFocus = false }: { locale: Locale; autoFocus?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setValue(searchParams.get("q") ?? "");
  }, [searchParams]);

  function onChange(next: string) {
    setValue(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (next.trim()) params.set("q", next.trim());
      else params.delete("q");
      params.delete("page");
      const nextParams: Record<string, string> = {};
      params.forEach((v, k) => {
        nextParams[k] = v;
      });
      router.replace(searchHref(locale, nextParams), { scroll: false });
    }, 350);
  }

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (timer.current) clearTimeout(timer.current);
        const params = new URLSearchParams(searchParams.toString());
        if (value.trim()) params.set("q", value.trim());
        else params.delete("q");
        params.delete("page");
        const nextParams: Record<string, string> = {};
        params.forEach((v, k) => {
          nextParams[k] = v;
        });
        router.push(searchHref(locale, nextParams));
      }}
      className="relative"
    >
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden="true" />
      <label htmlFor="search-query" className="sr-only">
        {t(locale, "search.placeholder")}
      </label>
      <Input
        id="search-query"
        type="search"
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t(locale, "search.placeholder")}
        className="h-12 pl-10 text-base"
      />
    </form>
  );
}
