import crypto from "node:crypto";
import type { Request, Response } from "express";
import { env } from "../../config/env";
import { User, hashPassword, verifyPassword, type UserDoc } from "../../models/user";
import { Role } from "../../models/role";
import { AuthenticationError, NotFoundError, ValidationError } from "../../utils/errors";
import { signAccessToken, accessCookieOptions } from "../../middleware/auth";
import { audit } from "../../models/audit-log";
import { logger } from "../../utils/logger";

const REFRESH_COOKIE = "refresh_token";
const ACCESS_COOKIE = "access_token";

function refreshCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.COOKIE_SECURE === "true",
    maxAge: 7 * 24 * 3600_000,
    path: "/",
  };
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export function setAuthCookies(res: Response, access: string, refresh: string): void {
  res.cookie(ACCESS_COOKIE, access, accessCookieOptions());
  res.cookie(REFRESH_COOKIE, refresh, refreshCookieOptions());
}

export function clearAuthCookies(res: Response): void {
  res.clearCookie(ACCESS_COOKIE, { path: "/" });
  res.clearCookie(REFRESH_COOKIE, { path: "/" });
}

export async function attachRolePermissions(user: UserDoc): Promise<void> {
  const role = await Role.findOne({ name: user.role }).lean();
  user.permissions = role?.permissions ?? [];
  await User.updateOne({ _id: user._id }, { $set: { permissions: user.permissions } });
}

export async function login(email: string, password: string, req: Request, res: Response) {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    throw new AuthenticationError("Invalid email or password");
  }
  if (user.status !== "active") throw new AuthenticationError("Account is disabled");

  await attachRolePermissions(user);
  const access = signAccessToken(user);
  const refresh = crypto.randomBytes(48).toString("hex");
  user.refreshTokens = [
    ...user.refreshTokens.filter((t) => t.expiresAt.getTime() > Date.now()).slice(-4),
    { tokenHash: hashToken(refresh), expiresAt: new Date(Date.now() + 7 * 24 * 3600_000) },
  ];
  user.lastLoginAt = new Date();
  await user.save();

  setAuthCookies(res, access, refresh);
  await audit(req, "login", "auth", String(user._id), { email: user.email });
  return publicUser(user);
}

export async function refresh(refreshToken: string | undefined, req: Request, res: Response) {
  if (!refreshToken) throw new AuthenticationError("Refresh token missing");
  const tokenHash = hashToken(refreshToken);
  const user = await User.findOne({ "refreshTokens.tokenHash": tokenHash });
  if (!user) throw new AuthenticationError("Invalid refresh token");

  const entry = user.refreshTokens.find((t) => t.tokenHash === tokenHash);
  if (!entry || entry.expiresAt.getTime() < Date.now()) {
    throw new AuthenticationError("Refresh token expired");
  }

  // Rotation: revoke the used token, issue a fresh pair.
  user.refreshTokens = user.refreshTokens.filter((t) => t.tokenHash !== tokenHash);
  const access = signAccessToken(user);
  const next = crypto.randomBytes(48).toString("hex");
  user.refreshTokens = [
    ...user.refreshTokens.filter((t) => t.expiresAt.getTime() > Date.now()).slice(-4),
    { tokenHash: hashToken(next), expiresAt: new Date(Date.now() + 7 * 24 * 3600_000) },
  ];
  await user.save();

  setAuthCookies(res, access, next);
  await audit(req, "token_refresh", "auth", String(user._id));
  return publicUser(user);
}

export async function logout(req: Request, res: Response) {
  const token = (req.cookies as Record<string, string> | undefined)?.refresh_token;
  if (token) {
    const tokenHash = hashToken(token);
    await User.updateOne({ "refreshTokens.tokenHash": tokenHash }, { $pull: { refreshTokens: { tokenHash } } });
  }
  clearAuthCookies(res);
  await audit(req, "logout", "auth");
  return { ok: true };
}

export async function changePassword(userId: string, current: string, next: string, req: Request) {
  const user = await User.findById(userId);
  if (!user) throw new NotFoundError("User");
  if (!(await verifyPassword(current, user.passwordHash))) throw new ValidationError("Current password is incorrect");
  user.passwordHash = await hashPassword(next);
  user.refreshTokens = [];
  await user.save();
  await audit(req, "change_password", "auth", String(user._id));
  return { ok: true };
}

export async function requestPasswordReset(email: string) {
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) return { ok: true }; // never reveal whether an account exists
  const token = crypto.randomBytes(32).toString("hex");
  user.set("passwordResetToken", crypto.createHash("sha256").update(token).digest("hex"));
  user.set("passwordResetExpires", new Date(Date.now() + 3600_000));
  await user.save();
  logger.info({ email, resetUrl: `${env.ADMIN_URL}/reset-password?token=${token}` }, "Password reset requested (dev: log only)");
  return { ok: true };
}

export async function resetPassword(token: string, password: string) {
  const hash = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({ passwordResetToken: hash });
  if (!user || !user.get("passwordResetExpires") || new Date(user.get("passwordResetExpires")).getTime() < Date.now()) {
    throw new ValidationError("Reset token is invalid or expired");
  }
  user.passwordHash = await hashPassword(password);
  user.set("passwordResetToken", null);
  user.set("passwordResetExpires", null);
  user.refreshTokens = [];
  await user.save();
  return { ok: true };
}

export function publicUser(user: UserDoc) {
  return {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    permissions: user.permissions ?? [],
    avatarSeed: user.avatarSeed,
    lastLoginAt: user.lastLoginAt?.toISOString() ?? null,
    preferences: user.preferences ?? { language: "en" },
  };
}

export function me(user: UserDoc) {
  return publicUser(user);
}

export async function updatePreferences(userId: string, prefs: { language?: "km" | "en" }, req: Request) {
  const user = await User.findById(userId);
  if (!user) throw new NotFoundError("User");
  if (prefs.language) user.preferences = { language: prefs.language };
  await user.save();
  await audit(req, "update", "user", String(user._id), { action: "preferences" });
  return publicUser(user);
}

export function getRefreshToken(req: Request): string | undefined {
  const fromCookie = (req.cookies as Record<string, string> | undefined)?.refresh_token;
  const fromBody = (req.body as { refreshToken?: string } | undefined)?.refreshToken;
  return fromCookie ?? fromBody;
}

