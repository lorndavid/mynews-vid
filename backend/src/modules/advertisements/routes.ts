import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as ads from "./service";

export const publicRouter = Router();

publicRouter.get(
  "/",
  validate({ query: z.object({ slot: z.string().optional() }) }),
  asyncHandler(async (req, res) => ok(res, await ads.listActive(req.query.slot ? String(req.query.slot) : undefined))),
);

publicRouter.post("/:id/track", validate({ params: z.object({ id: z.string() }), body: z.object({ kind: z.enum(["impression", "click"]) }) }), asyncHandler(async (req, res) => {
  const { kind } = req.body as { kind: "impression" | "click" };
  ok(res, await ads.track(String(req.params.id), kind));
}));

export const adminRouter = Router();
adminRouter.use(requireAuth);

const adInput = z.object({
  name: z.string().min(1),
  sponsor: z.string().optional(),
  placement: z.enum(["top-banner", "leaderboard", "sidebar", "in-content", "mobile-banner", "homepage-feature", "category-banner"]),
  imageId: z.string().optional(),
  mobileImageId: z.string().optional(),
  desktopImageId: z.string().optional(),
  targetUrl: z.string().optional(),
  startAt: z.string().datetime().optional(),
  endAt: z.string().datetime().optional(),
  priority: z.coerce.number().optional(),
  status: z.enum(["draft", "scheduled", "active", "paused", "expired"]).optional(),
  trackingUrl: z.string().optional(),
});

adminRouter.get("/", requirePermission("ads.read"), asyncHandler(async (req, res) => {
  const result = await ads.listAdmin(req.query);
  ok(res, { items: result.items, total: result.total, page: result.page, pageSize: result.pageSize, totalPages: Math.max(1, Math.ceil(result.total / result.pageSize)) });
}));

adminRouter.post("/", requirePermission("ads.create"), validate({ body: adInput }), asyncHandler(async (req, res) => created(res, await ads.createAd(req.body, req))));

adminRouter.patch("/:id", requirePermission("ads.update"), validate({ params: z.object({ id: z.string() }), body: adInput }), asyncHandler(async (req, res) => ok(res, await ads.updateAd(String(req.params.id), req.body, req))));

adminRouter.delete("/:id", requirePermission("ads.delete"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await ads.deleteAd(String(req.params.id), req))));

export default adminRouter;
