import { api } from "./client";
import type { AdUnit } from "../types";

export function getActiveAds(slot?: string): Promise<AdUnit[]> {
  return api.get<AdUnit[]>(`/advertisements${slot ? `?slot=${encodeURIComponent(slot)}` : ""}`);
}
