import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth, type AuthRequest } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as comments from "./service";

export const publicRouter = Router();

publicRouter.get(
  "/",
  validate({
    query: z.object({ articleId: z.string(), page: z.coerce.number().int().positive().optional(), pageSize: z.coerce.number().int().positive().max(50).optional() }),
  }),
  asyncHandler(async (req, res) => {
    const result = await comments.listPublic(String(req.query.articleId), Number(req.query.page) || 1, Number(req.query.pageSize) || 20);
    ok(res, result.items, { total: result.total, page: result.page, pageSize: result.pageSize, totalPages: Math.max(1, Math.ceil(result.total / result.pageSize)) });
  }),
);

publicRouter.post(
  "/",
  validate({
    body: z.object({
      articleId: z.string(),
      authorName: z.string().min(2).max(80),
      authorEmail: z.string().email(),
      content: z.string().min(2).max(4000),
    }),
  }),
  asyncHandler(async (req, res) => {
    const { articleId, authorName, authorEmail, content } = req.body as { articleId: string; authorName: string; authorEmail: string; content: string };
    created(res, await comments.createPublic(articleId, { authorName, authorEmail, content }));
  }),
);

export const adminRouter = Router();
adminRouter.use(requireAuth);

adminRouter.get(
  "/",
  requirePermission("comments.read"),
  asyncHandler(async (req, res) => {
    const result = await comments.listAdmin(req.query);
    ok(res, { items: result.items, total: result.total, page: result.page, pageSize: result.pageSize, totalPages: Math.max(1, Math.ceil(result.total / result.pageSize)) });
  }),
);

adminRouter.post(
  "/moderate",
  requirePermission("comments.moderate"),
  validate({ body: z.object({ ids: z.array(z.string()).min(1), action: z.enum(["approve", "reject", "spam", "delete"]) }) }),
  asyncHandler(async (req, res) => {
    const { ids, action } = req.body as { ids: string[]; action: "approve" | "reject" | "spam" | "delete" };
    ok(res, await comments.moderate(ids, action, String((req as AuthRequest).user!._id), req));
  }),
);

export default adminRouter;
