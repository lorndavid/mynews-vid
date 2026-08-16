import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as tags from "./service";

export const publicRouter = Router();

publicRouter.get(
  "/",
  asyncHandler(async (_req, res) => {
    ok(res, await tags.listPublic());
  }),
);

export const adminRouter = Router();
adminRouter.use(requireAuth);

const tagInput = z.object({
  name: z.object({ en: z.string().min(1), km: z.string().min(1) }),
  slug: z.string().optional(),
  description: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
});

adminRouter.get("/", requirePermission("tags.read"), asyncHandler(async (_req, res) => ok(res, await tags.listAdmin())));

adminRouter.post("/", requirePermission("tags.manage"), validate({ body: tagInput }), asyncHandler(async (req, res) => created(res, await tags.createTag(req.body, req))));

adminRouter.patch(
  "/:id",
  requirePermission("tags.manage"),
  validate({ params: z.object({ id: z.string() }), body: tagInput }),
  asyncHandler(async (req, res) => ok(res, await tags.updateTag(String(req.params.id), req.body, req))),
);

adminRouter.post(
  "/merge",
  requirePermission("tags.manage"),
  validate({ body: z.object({ sourceId: z.string(), targetId: z.string() }) }),
  asyncHandler(async (req, res) => {
    const { sourceId, targetId } = req.body as { sourceId: string; targetId: string };
    ok(res, await tags.mergeTags(sourceId, targetId, req));
  }),
);

adminRouter.delete("/:id", requirePermission("tags.manage"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await tags.deleteTag(String(req.params.id), req))));

export default adminRouter;
