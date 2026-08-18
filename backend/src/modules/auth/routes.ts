import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth, type AuthRequest } from "../../middleware/auth";
import { authLimiter } from "../../middleware/rate-limit";
import { ok } from "../../utils/api";
import * as auth from "./service";

const router = Router();

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });
const changePasswordSchema = z.object({ currentPassword: z.string().min(1), newPassword: z.string().min(8) });
const resetRequestSchema = z.object({ email: z.string().email() });
const resetSchema = z.object({ token: z.string().min(10), password: z.string().min(8) });

router.post(
  "/login",
  authLimiter,
  validate({ body: loginSchema }),
  asyncHandler(async (req, res) => {
    const { email, password } = req.body as { email: string; password: string };
    const user = await auth.login(email, password, req, res);
    ok(res, user);
  }),
);

router.post(
  "/refresh",
  asyncHandler(async (req, res) => {
    const user = await auth.refresh(auth.getRefreshToken(req), req, res);
    ok(res, user);
  }),
);

router.post(
  "/logout",
  asyncHandler(async (req, res) => {
    const result = await auth.logout(req, res);
    ok(res, result);
  }),
);

router.post(
  "/request-password-reset",
  authLimiter,
  validate({ body: resetRequestSchema }),
  asyncHandler(async (req, res) => {
    const { email } = req.body as { email: string };
    ok(res, await auth.requestPasswordReset(email));
  }),
);

router.post(
  "/reset-password",
  authLimiter,
  validate({ body: resetSchema }),
  asyncHandler(async (req, res) => {
    const { token, password } = req.body as { token: string; password: string };
    ok(res, await auth.resetPassword(token, password));
  }),
);

router.post(
  "/change-password",
  requireAuth,
  validate({ body: changePasswordSchema }),
  asyncHandler(async (req, res) => {
    const { currentPassword, newPassword } = req.body as { currentPassword: string; newPassword: string };
    ok(res, await auth.changePassword(String((req as AuthRequest).user!._id), currentPassword, newPassword, req));
  }),
);

router.get(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    ok(res, auth.me((req as AuthRequest).user!));
  }),
);

/** Update the signed-in admin's UI preferences (e.g. dashboard language). */
router.patch(
  "/me/preferences",
  requireAuth,
  validate({ body: z.object({ language: z.enum(["km", "en"]).optional() }) }),
  asyncHandler(async (req, res) => {
    const user = await auth.updatePreferences(String((req as AuthRequest).user!._id), req.body as { language?: "km" | "en" }, req);
    ok(res, user);
  }),
);

export default router;
