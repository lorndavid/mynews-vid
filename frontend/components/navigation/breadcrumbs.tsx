import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { t } from "@/lib/i18n";
import { homeHref } from "@/lib/links";
import type { Locale } from "@/lib/types";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  locale,
  className,
}: {
  items: Crumb[];
  locale: Locale;
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-caption", className)}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        <li className="py-0.5">
          <Link href={homeHref(locale)} className="font-medium text-muted transition-colors hover:text-accent">
            {t(locale, "breadcrumb.home")}
          </Link>
        </li>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-x-1.5 py-0.5">
              <ChevronRight className="size-3 shrink-0 text-faint" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link href={item.href} className="font-medium text-muted transition-colors hover:text-accent">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="line-clamp-1 max-w-[45vw] font-semibold text-ink-soft sm:max-w-md">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
