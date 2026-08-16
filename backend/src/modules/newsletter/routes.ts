import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as newsletter from "./service";

export const publicRouter = Router();

publicRouter.post(
  "/subscribe",
  validate({ body: z.object({ email: z.string().email() }) }),
  asyncHandler(async (req, res) => {
    const { email } = req.body as { email: string };
    created(res, await newsletter.subscribe(email));
  }),
);

publicRouter.get(
  "/unsubscribe",
  validate({ query: z.object({ token: z.string() }) }),
  asyncHandler(async (req, res) => {
    ok(res, await newsletter.unsubscribe(String(req.query.token)));
  }),
);

export const adminRouter = Router();
adminRouter.use(requireAuth);

adminRouter.get("/", requirePermission("newsletter.read"), asyncHandler(async (req, res) => {
  const result = await newsletter.listAdmin(req.query);
  ok(res, result.items, { total: result.total, page: result.page, pageSize: result.pageSize, totalPages: Math.max(1, Math.ceil(result.total / result.pageSize)) });
}));

export default adminRouter;
