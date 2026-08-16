"use client";

import { useEffect, useRef } from "react";
import { recordArticleView } from "@/lib/api/articles";

/**
 * Records a view for the article. Fires at most once per session
 * (sessionStorage key) so a single reader refresh does not inflate counts;
 * the backend additionally rate-limits and dedupes. Failures are silent —
 * reading the article must never depend on the tracking request.
 */
export function ViewTracker({ articleId }: { articleId: string }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const key = `sovann_view_${articleId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* storage unavailable — still record */
    }
    recordArticleView(articleId).catch(() => {
      /* best-effort tracking */
    });
  }, [articleId]);

  return null;
}
