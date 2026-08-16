import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

/**
 * Editorial section heading: kicker + title + optional subtitle
 * (+ optional view-all link). Heading level defaults to h2.
 */
export function SectionHeading({
  title,
  subtitle,
  kicker,
  href,
  hrefLabel,
  className,
  as: Tag = "h2",
}: {
  title: string;
  subtitle?: string;
  kicker?: string;
  href?: string;
  hrefLabel?: string;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <div className={cn("mb-4 flex items-end justify-between gap-4 border-b border-line pb-2.5", className)}>
      <div className="min-w-0">
        {kicker && <p className="text-kicker mb-1.5 text-accent">{kicker}</p>}
        <Tag className="text-h2">{title}</Tag>
        {subtitle && <p className="mt-1 text-caption text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1 text-caption font-semibold text-muted transition-colors hover:text-accent"
        >
          {hrefLabel}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
