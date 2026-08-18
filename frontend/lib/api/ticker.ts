import { apiFetch, API_ENABLED } from "./client";

export interface TickerItem {
  id: string;
  text: { en: string; km: string };
  /** `/article/{slug}` for linked articles, else a custom URL. */
  url: string | null;
  articleSlug?: string;
}

let tickerPromise: Promise<TickerItem[]> | null = null;

/** Active ticker items (cached for the session; short server TTL). */
export function getTickerItems(): Promise<TickerItem[]> {
  if (!API_ENABLED) return Promise.resolve([]);
  if (!tickerPromise) {
    tickerPromise = apiFetch<TickerItem[]>("/live-ticker").catch(() => []);
  }
  return tickerPromise;
}
