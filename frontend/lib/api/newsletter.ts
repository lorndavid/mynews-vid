import { api } from "./client";

/** Subscribe an email to the newsletter (public). Idempotent. */
export function subscribeNewsletter(email: string): Promise<{ id: string; status: string; already?: boolean }> {
  return api.post<{ id: string; status: string; already?: boolean }>("/newsletter/subscribe", { email });
}
