import Link from "next/link";
import { cn } from "@/lib/utils";
import { getCategory } from "@/lib/data";
import { categoryHref } from "@/lib/links";
import type { Locale } from "@/lib/types";

/**
 * Small category kicker. Links to the top-level section URL so
 * subcategory articles land on their section page. Pass `as="span"`
 * when the badge would otherwise nest inside another link (invalid
 * HTML: <a> cannot contain <a>).
 */
export function CategoryBadge({
  categorySlug,
  locale,
  className,
  as = "link",
}: {
  categorySlug: string;
  locale: Locale;
  className?: string;
  as?: "link" | "span";
}) {
  const category = getCategory(categorySlug);
  if (!category) return null;
  const target = category.parent ? category.parent : category.slug;
  const cls = cn(
    "text-kicker inline-flex items-center font-semibold text-accent transition-colors hover:text-accent-strong hover:underline underline-offset-4",
    className,
  );

  if (as === "span") {
    return <span className={cls}>{category.name[locale]}</span>;
  }

  return (
    <Link href={categoryHref(locale, target)} className={cls}>
      {category.name[locale]}
    </Link>
  );
}
