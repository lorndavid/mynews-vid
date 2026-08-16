import type { Response } from "express";

export function ok(res: Response, data: unknown, meta?: Record<string, unknown>): Response {
  return res.json({ success: true, data, meta });
}

export function created(res: Response, data: unknown): Response {
  return res.status(201).json({ success: true, data });
}

export function fail(res: Response, status: number, code: string, message: string, details?: unknown): Response {
  return res.status(status).json({ success: false, error: { code, message, details } });
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
}

export function paginationMeta(page: number, pageSize: number, total: number): PaginationMeta {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return {
    page,
    pageSize,
    total,
    totalPages,
    hasNextPage: page * pageSize < total,
  };
}

export function parsePage(query: Record<string, unknown>): { page: number; pageSize: number; skip: number; limit: number } {
  const page = Math.max(1, Number(query.page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(query.pageSize) || 20));
  return { page, pageSize, skip: (page - 1) * pageSize, limit: pageSize };
}
