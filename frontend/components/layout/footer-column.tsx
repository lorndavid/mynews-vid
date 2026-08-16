"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Footer column: static on md+; a collapsible accordion on mobile so the
 * footer stays compact without hiding anything from crawlers (content is
 * always in the DOM).
 */
export function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-kicker text-muted">{title}</h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={`${title}: ${open ? "collapse" : "expand"}`}
          className="flex size-8 items-center justify-center rounded-sm text-muted transition-colors hover:text-accent md:hidden"
        >
          <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} aria-hidden="true" />
        </button>
      </div>
      <div className={cn("mt-3", open ? "block" : "hidden", "md:mt-3 md:block")}>{children}</div>
    </div>
  );
}
