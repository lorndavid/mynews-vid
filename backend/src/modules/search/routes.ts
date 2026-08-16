import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { searchLimiter } from "../../middleware/rate-limit";
import { ok } from "../../utils/api";
import * as search from "./service";

export const publicRouter = Router();

publicRouter.get(
  "/",
  searchLimiter,
  validate({
    query: z.object({
      q: z.string().max(100).optional(),
      category: z.string().optional(),
      author: z.string().optional(),
      tag: z.string().optional(),
      type: z.string().optional(),
      sort: z.enum(["relevance", "newest"]).optional(),
      timeframe: z.enum(["day", "week", "month", "all"]).optional(),
      page: z.coerce.number().int().positive().optional(),
      pageSize: z.coerce.number().int().positive().max(50).optional(),
    }),
  }),
  asyncHandler(async (req, res) => {
    const result = await search.search(req.query as never);
    if (req.query.q) await search.logSearchQuery(String(req.query.q));
    ok(res, result.items, { total: result.total, page: result.page, pageSize: result.pageSize, totalPages: result.totalPages, hasNextPage: result.hasNextPage });
  }),
);

export const adminRouter = Router();
adminRouter.use(requireAuth);

adminRouter.get("/stats", requirePermission("analytics.read"), asyncHandler(async (_req, res) => ok(res, await search.searchStats())));

export default adminRouter;
