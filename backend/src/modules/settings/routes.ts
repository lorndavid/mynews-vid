import { Router } from "express";
import { z } from "zod";
import multer from "multer";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok } from "../../utils/api";
import { ValidationError } from "../../utils/errors";
import { env } from "../../config/env";
import * as settings from "./service";

export const publicRouter = Router();
publicRouter.get("/", asyncHandler(async (_req, res) => ok(res, await settings.publicSettings())));

/** Public site configuration — branding, theme, language, ticker. */
export const siteConfigRouter = Router();
siteConfigRouter.get("/config", asyncHandler(async (_req, res) => ok(res, await settings.siteConfig())));

const logoUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024 } });

export const adminRouter = Router();
adminRouter.use(requireAuth);

adminRouter.get("/", requirePermission("settings.update"), asyncHandler(async (_req, res) => ok(res, await settings.allSettings())));

adminRouter.put("/", requirePermission("settings.update"), validate({ body: z.record(z.unknown()) }), asyncHandler(async (req, res) => ok(res, await settings.updateSettings(req.body, req))));

const logoVariant = z.enum(["logo", "darkLogo", "favicon"]);

/** Upload a brand asset (primary logo, dark-mode logo or favicon) → MinIO. */
adminRouter.post(
  "/logo",
  requirePermission("settings.update"),
  logoUpload.single("file"),
  validate({ query: z.object({ variant: logoVariant }) }),
  asyncHandler(async (req, res) => {
    if (!req.file) throw new ValidationError("No file uploaded");
    const variant = logoVariant.parse(req.query.variant);
    ok(res, await settings.uploadLogo(variant, req.file, req));
  }),
);

adminRouter.delete(
  "/logo",
  requirePermission("settings.update"),
  validate({ query: z.object({ variant: logoVariant }) }),
  asyncHandler(async (req, res) => ok(res, await settings.removeLogo(logoVariant.parse(req.query.variant), req))),
);

export default adminRouter;
