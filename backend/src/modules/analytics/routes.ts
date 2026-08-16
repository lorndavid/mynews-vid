import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok } from "../../utils/api";
import * as analytics from "./service";

export const adminRouter = Router();
adminRouter.use(requireAuth, requirePermission("analytics.read"));

adminRouter.get("/dashboard", asyncHandler(async (_req, res) => ok(res, await analytics.dashboardStats())));

adminRouter.get(
  "/views",
  validate({ query: z.object({ days: z.coerce.number().int().max(90).optional() }) }),
  asyncHandler(async (req, res) => ok(res, await analytics.viewsSeries(Number(req.query.days) || 14))),
);

adminRouter.get(
  "/published",
  validate({ query: z.object({ days: z.coerce.number().int().max(90).optional() }) }),
  asyncHandler(async (req, res) => ok(res, await analytics.publishedSeries(Number(req.query.days) || 14))),
);

adminRouter.get("/categories", asyncHandler(async (_req, res) => ok(res, await analytics.categoryPerformance())));
adminRouter.get("/top-articles", asyncHandler(async (_req, res) => ok(res, await analytics.topArticles())));
adminRouter.get("/authors", asyncHandler(async (_req, res) => ok(res, await analytics.authorPerformance())));
adminRouter.get("/ads", asyncHandler(async (_req, res) => ok(res, await analytics.adPerformance())));

export default adminRouter;
