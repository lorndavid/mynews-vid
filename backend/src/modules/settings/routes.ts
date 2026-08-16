import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok } from "../../utils/api";
import * as settings from "./service";

export const publicRouter = Router();
publicRouter.get("/", asyncHandler(async (_req, res) => ok(res, await settings.publicSettings())));

export const adminRouter = Router();
adminRouter.use(requireAuth);

adminRouter.get("/", requirePermission("settings.update"), asyncHandler(async (_req, res) => ok(res, await settings.allSettings())));

adminRouter.put("/", requirePermission("settings.update"), validate({ body: z.record(z.unknown()) }), asyncHandler(async (req, res) => ok(res, await settings.updateSettings(req.body, req))));

export default adminRouter;
