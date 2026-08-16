import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as authors from "./service";

export const publicRouter = Router();

publicRouter.get("/", asyncHandler(async (_req, res) => ok(res, await authors.listPublic())));
publicRouter.get("/:slug", asyncHandler(async (req, res) => ok(res, await authors.getBySlug(String(req.params.slug)))));

export const adminRouter = Router();
adminRouter.use(requireAuth);

const authorInput = z.object({
  name: z.string().min(1),
  nameKhmer: z.string().optional(),
  role: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
  bio: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
  avatarSeed: z.string().optional(),
  email: z.string().email().optional(),
  social: z.object({ facebook: z.string().optional(), telegram: z.string().optional(), x: z.string().optional() }).optional(),
  status: z.enum(["active", "inactive"]).optional(),
});

adminRouter.get("/", requirePermission("authors.read"), asyncHandler(async (_req, res) => ok(res, await authors.listAdmin())));

adminRouter.post("/", requirePermission("authors.manage"), validate({ body: authorInput }), asyncHandler(async (req, res) => created(res, await authors.createAuthor(req.body, req))));

adminRouter.patch(
  "/:id",
  requirePermission("authors.manage"),
  validate({ params: z.object({ id: z.string() }), body: authorInput }),
  asyncHandler(async (req, res) => ok(res, await authors.updateAuthor(String(req.params.id), req.body, req))),
);

adminRouter.delete("/:id", requirePermission("authors.manage"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await authors.deleteAuthor(String(req.params.id), req))));

export default adminRouter;
