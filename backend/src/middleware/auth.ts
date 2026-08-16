import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { User, type UserDoc } from "../models/user";
import { AuthenticationError } from "../utils/errors";

export interface AuthRequest extends Request {
  user?: UserDoc;
  token?: string;
}

export interface AccessTokenPayload {
  sub: string;
  role: string;
  perms: string[];
  type: "access";
}

export function signAccessToken(user: UserDoc): string {
  const payload: AccessTokenPayload = {
    sub: String(user._id),
    role: user.role,
    perms: user.permissions ?? [],
    type: "access",
  };
  return jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: env.JWT_ACCESS_EXPIRES as jwt.SignOptions["expiresIn"] });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload;
}

export function accessCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: env.COOKIE_SECURE === "true",
    maxAge: 15 * 60 * 1000,
    path: "/",
  };
}

/** Require a valid access token (from httpOnly cookie or Authorization header). */
export async function requireAuth(req: AuthRequest, _res: Response, next: NextFunction): Promise<void> {
  try {
    const cookieToken = (req.cookies as Record<string, string> | undefined)?.access_token;
    const headerToken = req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.slice(7)
      : undefined;
    const token = cookieToken ?? headerToken;
    if (!token) throw new AuthenticationError();

    const payload = verifyAccessToken(token);
    const user = await User.findById(payload.sub).lean();
    if (!user) throw new AuthenticationError("Account no longer exists");
    if (user.status !== "active") throw new AuthenticationError("Account is disabled");

    (req as AuthRequest).user = user;
    (req as AuthRequest).token = token;
    next();
  } catch (err) {
    next(err instanceof AuthenticationError ? err : new AuthenticationError("Invalid or expired token"));
  }
}
