"use client";

import { useEffect, useRef } from "react";

/**
 * Thin reading-progress bar pinned to the top edge. Uses a scaleX
 * transform (no layout writes) and a rAF-throttled scroll listener.
 */
export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const bar = barRef.current;
        if (!bar) return;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        const progress = total > 0 ? window.scrollY / total : 0;
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]" aria-hidden="true">
      <div ref={barRef} className="h-full w-full origin-left bg-accent/80" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
