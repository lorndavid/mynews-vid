import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok } from "../../utils/api";
import { AuditLog } from "../../models/audit-log";

export const adminRouter = Router();
adminRouter.use(requireAuth);

adminRouter.get(
  "/",
  requirePermission("audit.read"),
  validate({
    query: z.object({
      page: z.coerce.number().int().positive().optional(),
      pageSize: z.coerce.number().int().positive().max(100).optional(),
      resource: z.string().optional(),
      action: z.string().optional(),
      q: z.string().optional(),
    }),
  }),
  asyncHandler(async (req, res) => {
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 30;
    const filter: Record<string, unknown> = {};
    if (req.query.resource) filter.resource = req.query.resource;
    if (req.query.action) filter.action = req.query.action;
    if (req.query.q) filter.userName = { $regex: String(req.query.q), $options: "i" };

    const [total, docs] = await Promise.all([
      AuditLog.countDocuments(filter),
      AuditLog.find(filter).sort({ createdAt: -1 }).skip((page - 1) * pageSize).limit(pageSize).lean(),
    ]);
    ok(res, {
      items: docs.map((d) => ({
        id: String(d._id),
        user: d.userName,
        action: d.action,
        resource: d.resource,
        resourceId: d.resourceId,
        metadata: d.metadata,
        ip: d.ip,
        userAgent: d.userAgent,
        createdAt: d.createdAt.toISOString(),
      })),
      total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    });
  }),
);

export default adminRouter;
