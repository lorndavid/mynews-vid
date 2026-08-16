/**
 * Typed API client for the Sovann backend (v1).
 *
 * All public endpoints live under `/api/v1` and return the envelope:
 *   { success: true, data, meta? }   |   { success: false, error: { code, message } }
 *
 * The base URL resolves to the same-origin Next.js rewrite (`/api/v1` →
 * backend) when running through the Docker frontend, or to
 * `NEXT_PUBLIC_API_URL` when set (e.g. `http://localhost:4000` in dev).
 */

/**
 * Resolve the API base URL.
 * - Browser: same-origin `/api/v1` (Next rewrites forward it to the backend).
 * - Server: the backend service URL (`API_URL`, baked at build / set at
 *   runtime in Docker) so server components never depend on relative fetches.
 */
function resolveApiBase(): string {
  // `API_URL` is the backend *root* (e.g. http://backend:4000) — append the
  // versioned prefix for server-side calls.
  const serverRoot =
    typeof window === "undefined" ? process.env.API_URL?.replace(/\/$/, "") : undefined;
  if (serverRoot) return `${serverRoot}/api/v1`;
  // `NEXT_PUBLIC_API_URL` is a full base including the prefix
  // (e.g. http://localhost:4000/api/v1); otherwise same-origin rewrite.
  return process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "/api/v1";
}

export const API_BASE: string = resolveApiBase();

/** True when the frontend should read from the backend instead of mock data. */
export const API_ENABLED: boolean =
  (process.env.NEXT_PUBLIC_DATA_SOURCE ?? "mock") === "api";

export interface ApiErrorPayload {
  code: string;
  message: string;
  details?: unknown;
}

export class ApiError extends Error {
  status: number;
  code: string;
  details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    pageSize?: number;
    totalPages?: number;
    hasNextPage?: boolean;
    nextCursor?: string;
    [k: string]: unknown;
  };
  error?: ApiErrorPayload;
}

export interface ApiList<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage?: boolean;
}

/** Build a query string from optional params, skipping empty values. */
export function qs(params: Record<string, string | number | boolean | undefined>): string {
  const clean = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== "" && v !== false,
  );
  if (clean.length === 0) return "";
  return `?${clean
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join("&")}`;
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  timeoutMs = 12_000,
): Promise<T> {
  const { data } = await apiFetchEnvelope<T>(path, init, timeoutMs);
  return data;
}

/** Fetch and return both the payload and its pagination metadata. */
export async function apiFetchEnvelope<T>(
  path: string,
  init?: RequestInit,
  timeoutMs = 12_000,
): Promise<{ data: T; meta?: ApiEnvelope<T>["meta"] }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
      // Server components should not cache live news data.
      cache: init?.cache ?? "no-store",
    });
  } catch (err) {
    throw new ApiError(0, "NETWORK_ERROR", "Unable to reach the news API", err);
  } finally {
    clearTimeout(timer);
  }

  const body = (await res.json().catch(() => ({}))) as ApiEnvelope<T>;
  if (!res.ok || body.success === false) {
    const error = body.error;
    throw new ApiError(res.status, error?.code ?? "API_ERROR", error?.message ?? `Request failed (${res.status})`, error?.details);
  }
  return { data: body.data, meta: body.meta };
}

export const api = {
  get: <T>(path: string, init?: RequestInit) => apiFetch<T>(path, init),
  post: <T>(path: string, data?: unknown, init?: RequestInit) =>
    apiFetch<T>(path, {
      method: "POST",
      body: data === undefined ? undefined : JSON.stringify(data),
      ...init,
    }),
};
