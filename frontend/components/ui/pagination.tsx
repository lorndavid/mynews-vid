import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/types";
import { t } from "@/lib/i18n";

/**
 * URL-driven pagination. `buildHref(page)` produces the URL for each page,
 * keeping the component agnostic to the query shape of the caller.
 */
export function Pagination({
  page,
  totalPages,
  buildHref,
  locale,
  className,
}: {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
  locale: Locale;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const pages = new Set<number>([1, totalPages, page - 1, page, page + 1]);
  const list = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);

  const linkCls =
    "inline-flex size-9 items-center justify-center rounded-sm border text-sm font-medium transition-colors hover:border-ink";

  return (
    <nav aria-label={t(locale, "pagination.page")} className={cn("flex items-center gap-1.5", className)}>
      {page > 1 ? (
        <Link href={buildHref(page - 1)} className={linkCls} aria-label={t(locale, "pagination.previous")}>
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className={cn(linkCls, "pointer-events-none opacity-40")} aria-hidden="true">
          <ChevronLeft className="size-4" />
        </span>
      )}

      {list.map((p, i) => {
        const prev = list[i - 1];
        const gap = prev !== undefined && p - prev > 1;
        return (
          <span key={p} className="contents">
            {gap && <span className="px-1 text-faint">…</span>}
            {p === page ? (
              <span aria-current="page" className="inline-flex size-9 items-center justify-center rounded-sm bg-ink text-sm font-semibold text-paper dark:bg-ink-soft dark:text-paper">
                {p}
              </span>
            ) : (
              <Link href={buildHref(p)} className={cn(linkCls, "border-line-strong text-ink-soft hover:text-ink")}>
                {p}
              </Link>
            )}
          </span>
        );
      })}

      {page < totalPages ? (
        <Link href={buildHref(page + 1)} className={linkCls} aria-label={t(locale, "pagination.next")}>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span className={cn(linkCls, "pointer-events-none opacity-40")} aria-hidden="true">
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
