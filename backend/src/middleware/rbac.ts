import type { NextFunction, Response } from "express";
import { AuthorizationError } from "../utils/errors";
import type { AuthRequest } from "./auth";

/**
 * Require one or more granular permissions on the authenticated user.
 * Role membership is enforced through the permissions attached to the
 * user's role (seeded in the Role model) — never a bare "isAdmin" check.
 */
export function requirePermission(...perms: string[]) {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    const user = req.user;
    if (!user) {
      next(new AuthorizationError());
      return;
    }
    const granted = user.permissions ?? [];
    const missing = perms.filter((p) => !granted.includes(p));
    if (missing.length > 0) {
      next(new AuthorizationError(`Missing permission: ${missing.join(", ")}`));
      return;
    }
    next();
  };
}
