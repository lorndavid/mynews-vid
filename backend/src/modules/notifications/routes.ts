import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth, type AuthRequest } from "../../middleware/auth";
import { ok } from "../../utils/api";
import { Notification } from "../../models/notification";

const router = Router();
router.use(requireAuth);

router.get(
  "/",
  validate({
    query: z.object({ limit: z.coerce.number().int().max(50).optional(), unreadOnly: z.enum(["true", "false"]).optional() }),
  }),
  asyncHandler(async (req, res) => {
    const user = (req as AuthRequest).user!;
    const limit = Math.min(50, Number(req.query.limit) || 20);
    const filter: Record<string, unknown> = { $or: [{ user: user._id }, { user: null }] };
    if (req.query.unreadOnly === "true") filter.read = false;
    const items = await Notification.find(filter).sort({ createdAt: -1 }).limit(limit).lean();
    const unread = await Notification.countDocuments({ ...filter, read: false });
    ok(res, {
      items: items.map((n) => ({
        id: String(n._id),
        type: n.type,
        title: n.title,
        message: n.message,
        resource: n.resource,
        resourceId: n.resourceId,
        read: n.read,
        createdAt: n.createdAt.toISOString(),
      })),
      unread,
    });
  }),
);

router.patch(
  "/:id/read",
  validate({ params: z.object({ id: z.string() }) }),
  asyncHandler(async (req, res) => {
    await Notification.updateOne({ _id: req.params.id }, { $set: { read: true } });
    ok(res, { ok: true });
  }),
);

router.post(
  "/read-all",
  asyncHandler(async (req, res) => {
    const user = (req as AuthRequest).user!;
    await Notification.updateMany({ $or: [{ user: user._id }, { user: null }], read: false }, { $set: { read: true } });
    ok(res, { ok: true });
  }),
);

export default router;
