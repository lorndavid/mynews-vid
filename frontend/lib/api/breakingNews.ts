import { api } from "./client";
import type { BreakingItem } from "../types";

/** Currently active breaking news alerts (public). */
export function getBreakingNews(): Promise<BreakingItem[]> {
  return api.get<BreakingItem[]>("/breaking-news");
}
