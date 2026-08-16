"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Subtle scroll-reveal. Content renders fully visible (SSR / no-JS safe);
 * elements already on screen never hide, so there is no flash. Elements
 * below the fold fade up softly as they enter the viewport.
 *
 * `prefers-reduced-motion` users get an instant, content-identical result —
 * the transition is disabled by the global reduced-motion rule.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Never hide content that is already within the viewport.
    if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
      setHidden(true);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHidden(false);
          io.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      // @ts-expect-error — ref typing across polymorphic tag
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none",
        hidden && "translate-y-4 opacity-0",
        className,
      )}
      style={{ transitionDelay: hidden ? "0ms" : `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
