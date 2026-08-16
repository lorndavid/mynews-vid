import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as breaking from "./service";

export const publicRouter = Router();
publicRouter.get("/", asyncHandler(async (_req, res) => ok(res, await breaking.listActive())));

export const adminRouter = Router();
adminRouter.use(requireAuth);

const breakingInput = z.object({
  headline: z.object({ en: z.string().min(1), km: z.string().min(1) }),
  article: z.string().optional(),
  priority: z.coerce.number().optional(),
  status: z.enum(["draft", "scheduled", "active", "inactive"]).optional(),
  startsAt: z.string().datetime().optional(),
  endsAt: z.string().datetime().optional(),
});

adminRouter.get("/", requirePermission("articles.read"), asyncHandler(async (_req, res) => ok(res, await breaking.listAdmin())));

adminRouter.post("/", requirePermission("breaking.create"), validate({ body: breakingInput }), asyncHandler(async (req, res) => created(res, await breaking.createBreaking(req.body, req))));

adminRouter.post("/:id/activate", requirePermission("breaking.create"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await breaking.setStatus(String(req.params.id), "active"))));

adminRouter.post("/:id/deactivate", requirePermission("breaking.create"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await breaking.setStatus(String(req.params.id), "inactive"))));

adminRouter.patch("/:id", requirePermission("breaking.create"), validate({ params: z.object({ id: z.string() }), body: breakingInput }), asyncHandler(async (req, res) => ok(res, await breaking.updateBreaking(String(req.params.id), req.body, req))));

adminRouter.delete("/:id", requirePermission("breaking.create"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await breaking.deleteBreaking(String(req.params.id), req))));

export default adminRouter;
