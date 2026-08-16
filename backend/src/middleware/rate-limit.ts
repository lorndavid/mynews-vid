import rateLimit from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { redis } from "../config/db";

function store() {
  if (redis.status !== "ready") return undefined;
  return new RedisStore({ sendCommand: (...args: string[]) => redis.call(...(args as [string, ...string[]])) as Promise<number> });
}

/** General public API — permissive for article reads. */
export const publicLimiter = rateLimit({
  windowMs: 60_000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  store: store(),
  message: { success: false, error: { code: "RATE_LIMITED", message: "Too many requests, please slow down" } },
});

/** Strict limiter for auth endpoints. */
export const authLimiter = rateLimit({
  windowMs: 15 * 60_000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  store: store(),
  message: { success: false, error: { code: "RATE_LIMITED", message: "Too many attempts, try again later" } },
});

/** Search endpoint limiter. */
export const searchLimiter = rateLimit({
  windowMs: 60_000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  store: store(),
  message: { success: false, error: { code: "RATE_LIMITED", message: "Search rate limit reached" } },
});

/** View tracking limiter. */
export const viewLimiter = rateLimit({
  windowMs: 60_000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
  store: store(),
  message: { success: false, error: { code: "RATE_LIMITED", message: "Slow down" } },
});

/** Admin API limiter. */
export const adminLimiter = rateLimit({
  windowMs: 60_000,
  limit: 600,
  standardHeaders: true,
  legacyHeaders: false,
  store: store(),
  message: { success: false, error: { code: "RATE_LIMITED", message: "Too many requests" } },
});
