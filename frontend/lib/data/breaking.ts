import type { BreakingItem, Localized } from "../types";

const L = (en: string, km: string): Localized => ({ en, km });

/**
 * Breaking news. Currently static mock items; the component is ready to
 * be fed from a real-time feed (SSE/WebSocket) without UI changes.
 */
export const breakingItems: BreakingItem[] = [
  {
    id: "breaking-1",
    headline: L(
      "Cabinet approves National Digital Economy Policy 2030",
      "គណៈរដ្ឋមន្ត្រី អនុម័តគោលនយោបាយសេដ្ឋកិច្ចឌីជីថលជាតិ ២០៣០",
    ),
    articleSlug: "digital-economy-policy-2030",
    startedAt: "2026-08-15T20:15:00+07:00",
  },
  {
    id: "breaking-2",
    headline: L(
      "Tonle Sap water levels drop to a decade low, officials warn",
      "មន្ត្រីព្រមាន៖ កម្រិតទឹកបឹងទន្លេសាប ធ្លាក់ចុះទាបបំផុតក្នុងមួយទសវត្សរ៍",
    ),
    articleSlug: "tonle-sap-water-levels-decade-low",
    startedAt: "2026-08-15T15:48:00+07:00",
  },
];
