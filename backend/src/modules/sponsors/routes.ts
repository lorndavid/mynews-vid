import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as sponsors from "./service";

export const publicRouter = Router();
publicRouter.get("/", asyncHandler(async (_req, res) => ok(res, await sponsors.listPublic())));
publicRouter.get("/articles", asyncHandler(async (_req, res) => ok(res, await sponsors.listSponsoredArticles())));

export const adminRouter = Router();
adminRouter.use(requireAuth);

const sponsorInput = z.object({
  name: z.string().min(1),
  nameKhmer: z.string().optional(),
  tagline: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
  website: z.string().optional(),
  logoId: z.string().optional(),
  status: z.enum(["active", "inactive"]).optional(),
});

adminRouter.get("/", requirePermission("ads.read"), asyncHandler(async (_req, res) => ok(res, await sponsors.listAdmin())));
adminRouter.post("/", requirePermission("ads.create"), validate({ body: sponsorInput }), asyncHandler(async (req, res) => created(res, await sponsors.createSponsor(req.body, req))));
adminRouter.patch("/:id", requirePermission("ads.update"), validate({ params: z.object({ id: z.string() }), body: sponsorInput }), asyncHandler(async (req, res) => ok(res, await sponsors.updateSponsor(String(req.params.id), req.body, req))));
adminRouter.delete("/:id", requirePermission("ads.delete"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await sponsors.deleteSponsor(String(req.params.id), req))));

export default adminRouter;
