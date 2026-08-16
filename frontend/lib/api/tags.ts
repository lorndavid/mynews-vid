import { api } from "./client";
import type { Tag } from "../types";

export function getTags(): Promise<Tag[]> {
  return api.get<Tag[]>("/tags");
}
