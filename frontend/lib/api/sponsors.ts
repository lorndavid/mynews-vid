import { api } from "./client";
import type { Sponsor } from "../types";

export function getSponsors(): Promise<Sponsor[]> {
  return api.get<Sponsor[]>("/sponsored");
}
