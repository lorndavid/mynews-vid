import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "danger" | "subtle";
type Size = "sm" | "md" | "icon";

const styles: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  outline: "border border-line-strong bg-surface text-ink hover:border-accent hover:text-accent",
  ghost: "text-ink-soft hover:bg-ink/5 hover:text-ink dark:hover:bg-white/5",
  danger: "bg-red-700 text-white hover:bg-red-800",
  subtle: "bg-accent-soft text-accent hover:bg-accent/15",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-2.5 text-[0.8125rem] gap-1.5",
  md: "h-9.5 px-3.5 text-[0.875rem] gap-2",
  icon: "h-8 w-8 justify-center",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50",
        styles[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
});
