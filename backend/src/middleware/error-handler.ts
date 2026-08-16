import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { env } from "../config/env";
import { AppError, ValidationError } from "../utils/errors";
import { logger } from "../utils/logger";

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ success: false, error: { code: "NOT_FOUND", message: "Route not found" } });
}

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ZodError) {
    const issues = err.issues.map((i) => ({ path: i.path.join("."), message: i.message }));
    res.status(400).json({ success: false, error: { code: "VALIDATION_ERROR", message: "Invalid request", details: issues } });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ success: false, error: { code: err.code, message: err.message, details: err.details } });
    return;
  }

  const mongooseError = err as { code?: number; name?: string };
  if (mongooseError.code === 11000) {
    res.status(409).json({ success: false, error: { code: "CONFLICT", message: "A record with that value already exists" } });
    return;
  }

  logger.error({ err: err instanceof Error ? { message: err.message, stack: err.stack } : err, path: req.path }, "Unhandled error");
  const message = env.NODE_ENV === "production" ? "Internal server error" : (err instanceof Error ? err.message : String(err));
  res.status(500).json({ success: false, error: { code: "INTERNAL_ERROR", message } });
}

/** Allow routes to report validation errors without throwing (e.g. file checks). */
export { ValidationError };
