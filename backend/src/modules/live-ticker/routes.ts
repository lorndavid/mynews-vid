import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { ok, created } from "../../utils/api";
import * as ticker from "./service";

export const publicRouter = Router();
publicRouter.get("/", asyncHandler(async (_req, res) => ok(res, await ticker.listActive())));

export const adminRouter = Router();
adminRouter.use(requireAuth);

const idParam = z.object({ id: z.string() });

const tickerInput = z.object({
  text: z.object({ en: z.string().max(300).optional(), km: z.string().max(300).optional() }).optional(),
  article: z.string().nullish(),
  url: z.string().url().or(z.literal("")).nullish(),
  priority: z.coerce.number().int().optional(),
  status: z.enum(["draft", "active", "inactive"]).optional(),
  startsAt: z.string().datetime().nullish(),
  endsAt: z.string().datetime().nullish(),
  sortOrder: z.coerce.number().int().optional(),
});

adminRouter.get("/", requirePermission("articles.read"), asyncHandler(async (_req, res) => ok(res, await ticker.listAdmin())));

adminRouter.post("/", requirePermission("articles.create"), validate({ body: tickerInput }), asyncHandler(async (req, res) => created(res, await ticker.createItem(req.body, req))));

adminRouter.post("/reorder", requirePermission("articles.create"), validate({ body: z.object({ ids: z.array(z.string()).min(1) }) }), asyncHandler(async (req, res) => ok(res, await ticker.reorder(req.body.ids, req))));

adminRouter.patch("/:id", requirePermission("articles.create"), validate({ params: idParam, body: tickerInput }), asyncHandler(async (req, res) => ok(res, await ticker.updateItem(String(req.params.id), req.body, req))));

adminRouter.delete("/:id", requirePermission("articles.create"), validate({ params: idParam }), asyncHandler(async (req, res) => ok(res, await ticker.deleteItem(String(req.params.id), req))));

export default adminRouter;
