import { Router } from "express";
import { z } from "zod";
import multer from "multer";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth, type AuthRequest } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { adminLimiter } from "../../middleware/rate-limit";
import { ok, created } from "../../utils/api";
import { ValidationError } from "../../utils/errors";
import { env } from "../../config/env";
import * as media from "./service";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.MAX_UPLOAD_MB * 1024 * 1024 },
});

export const adminRouter = Router();
adminRouter.use(requireAuth, adminLimiter);

const metadataSchema = z.object({
  alt: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
  caption: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
  credit: z.object({ en: z.string().optional(), km: z.string().optional() }).optional(),
});

// Multi-file upload (max 10 files per request).
adminRouter.post(
  "/upload",
  requirePermission("media.upload"),
  upload.array("files", 10),
  asyncHandler(async (req, res) => {
    const files = (req.files as Express.Multer.File[]) ?? [];
    if (files.length === 0) throw new ValidationError("No files uploaded");
    const meta = metadataSchema.parse(req.body ?? {});
    const user = (req as AuthRequest).user!;
    const results = [];
    for (const file of files) {
      const doc = await media.uploadImage(file.buffer, file.mimetype, "articles", meta, String(user._id));
      results.push({
        id: String(doc._id),
        url: doc.url,
        mimeType: doc.mimeType,
        width: doc.width,
        height: doc.height,
        size: doc.size,
        variants: Object.keys(doc.variants),
      });
    }
    created(res, results);
  }),
);

adminRouter.get("/", requirePermission("media.read"), asyncHandler(async (req, res) => {
  const result = await media.listMedia(req.query);
  ok(res, { items: result.items, total: result.total, page: result.page, pageSize: result.pageSize, totalPages: Math.max(1, Math.ceil(result.total / result.pageSize)) });
}));

adminRouter.get("/:id/usage", requirePermission("media.read"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await media.mediaUsage(String(req.params.id)))));

adminRouter.get("/:id", requirePermission("media.read"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await media.getMedia(String(req.params.id)))));

adminRouter.patch(
  "/:id",
  requirePermission("media.update"),
  validate({ params: z.object({ id: z.string() }), body: metadataSchema }),
  asyncHandler(async (req, res) => ok(res, await media.updateMedia(String(req.params.id), req.body, req))),
);

adminRouter.delete("/:id", requirePermission("media.delete"), validate({ params: z.object({ id: z.string() }) }), asyncHandler(async (req, res) => ok(res, await media.deleteMedia(String(req.params.id), req))));

export default adminRouter;
