import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as categories from "./service";

export const publicRouter = Router();

publicRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    ok(res, await categories.listPublic());
  }),
);

publicRouter.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    ok(res, await categories.getBySlug(String(req.params.slug)));
  }),
);

export const adminRouter = Router();
adminRouter.use(requireAuth);

const categoryInput = z.object({
  name: z.object({ en: z.string().min(1), km: z.string().min(1) }),
  slug: z.string().optional(),
  description: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
  parent: z.string().optional(),
  order: z.coerce.number().optional(),
  layout: z.enum(["lead-list", "grid-3", "split", "compact-grid"]).optional(),
  status: z.enum(["active", "inactive"]).optional(),
  icon: z.string().optional(),
});

adminRouter.get(
  "/",
  requirePermission("categories.read"),
  asyncHandler(async (_req, res) => {
    ok(res, await categories.listAdmin());
  }),
);

adminRouter.post(
  "/",
  requirePermission("categories.manage"),
  validate({ body: categoryInput }),
  asyncHandler(async (req, res) => {
    created(res, await categories.createCategory(req.body, req));
  }),
);

adminRouter.patch(
  "/:id",
  requirePermission("categories.manage"),
  validate({ params: z.object({ id: z.string() }), body: categoryInput }),
  asyncHandler(async (req, res) => {
    ok(res, await categories.updateCategory(String(req.params.id), req.body, req));
  }),
);

adminRouter.delete(
  "/:id",
  requirePermission("categories.manage"),
  validate({ params: z.object({ id: z.string() }) }),
  asyncHandler(async (req, res) => {
    ok(res, await categories.deleteCategory(String(req.params.id), req));
  }),
);

export default adminRouter;
