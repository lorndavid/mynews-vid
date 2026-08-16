import { cn, seededHue } from "@/lib/utils";

/**
 * Initials avatar — used for authors. Deterministic hue per person;
 * swap for a real image URL when author photos exist.
 */
export function Avatar({
  seed,
  name,
  className,
}: {
  seed: string;
  name: string;
  className?: string;
}) {
  const hue = seededHue(seed);
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold text-white",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 42% 42%), hsl(${(hue + 24) % 360} 45% 30%))`,
      }}
    >
      <span className="text-[0.85em] leading-none">{initials}</span>
    </span>
  );
}
