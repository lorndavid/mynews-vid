import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok } from "../../utils/api";
import { ROLE_DEFINITIONS } from "../../models/role";
import * as users from "./service";

const router = Router();

router.use(requireAuth);

const roleNames = Object.keys(ROLE_DEFINITIONS) as [string, ...string[]];

const querySchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  pageSize: z.coerce.number().int().positive().max(100).optional(),
  role: z.string().optional(),
  status: z.enum(["active", "inactive"]).optional(),
  q: z.string().optional(),
});

router.get(
  "/",
  requirePermission("users.read"),
  validate({ query: querySchema }),
  asyncHandler(async (req, res) => {
    const result = await users.listUsers(req.query);
    ok(res, { items: result.items, total: result.total, page: result.page, pageSize: result.pageSize, totalPages: Math.max(1, Math.ceil(result.total / result.pageSize)) });
  }),
);

router.post(
  "/",
  requirePermission("users.create"),
  validate({
    body: z.object({
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(8),
      role: z.enum(roleNames),
    }),
  }),
  asyncHandler(async (req, res) => {
    ok(res, await users.createUser(req.body, req));
  }),
);

router.patch(
  "/:id",
  requirePermission("users.update"),
  validate({
    params: z.object({ id: z.string() }),
    body: z.object({
      name: z.string().min(2).optional(),
      role: z.enum(roleNames).optional(),
      status: z.enum(["active", "inactive"]).optional(),
    }),
  }),
  asyncHandler(async (req, res) => {
    ok(res, await users.updateUser(req.params.id, req.body, req));
  }),
);

router.delete(
  "/:id",
  requirePermission("users.delete"),
  validate({ params: z.object({ id: z.string() }) }),
  asyncHandler(async (req, res) => {
    ok(res, await users.deleteUser(req.params.id, req));
  }),
);

router.post(
  "/:id/reset-password",
  requirePermission("users.update"),
  validate({
    params: z.object({ id: z.string() }),
    body: z.object({ password: z.string().min(8) }),
  }),
  asyncHandler(async (req, res) => {
    ok(res, await users.resetUserPassword(req.params.id, req.body.password, req));
  }),
);

router.get(
  "/roles",
  requirePermission("users.read"),
  asyncHandler(async (_req, res) => {
    ok(res, Object.entries(ROLE_DEFINITIONS).map(([name, def]) => ({ name, description: def.description, permissions: def.permissions })));
  }),
);

export default router;
