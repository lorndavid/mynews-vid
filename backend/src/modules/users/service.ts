import type { Request } from "express";
import { User, hashPassword } from "../../models/user";
import { ROLE_DEFINITIONS } from "../../models/role";
import { audit } from "../../models/audit-log";
import { ConflictError, NotFoundError, ValidationError } from "../../utils/errors";
import { parsePage } from "../../utils/api";

export function sanitizeUser(u: { _id: unknown; name: string; email: string; role: string; permissions?: string[]; status: string; avatarSeed?: string; lastLoginAt?: Date; createdAt: Date }) {
  return {
    id: String(u._id),
    name: u.name,
    email: u.email,
    role: u.role,
    permissions: u.permissions ?? [],
    status: u.status,
    avatarSeed: u.avatarSeed,
    lastLoginAt: u.lastLoginAt?.toISOString() ?? null,
    createdAt: u.createdAt.toISOString(),
  };
}

export async function listUsers(query: Record<string, unknown>) {
  const { page, pageSize, skip, limit } = parsePage(query);
  const filter: Record<string, unknown> = {};
  if (query.role) filter.role = query.role;
  if (query.status) filter.status = query.status;
  if (query.q) filter.email = { $regex: String(query.q), $options: "i" };

  const [total, users] = await Promise.all([
    User.countDocuments(filter),
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
  ]);
  return { items: users.map(sanitizeUser), total, page, pageSize };
}

export async function createUser(data: { name: string; email: string; password: string; role: string }, req: Request) {
  if (!ROLE_DEFINITIONS[data.role]) throw new ValidationError(`Unknown role: ${data.role}`);
  const exists = await User.findOne({ email: data.email.toLowerCase() });
  if (exists) throw new ConflictError("A user with that email already exists");

  const permissions = ROLE_DEFINITIONS[data.role]?.permissions ?? [];
  const user = await User.create({
    name: data.name,
    email: data.email.toLowerCase(),
    passwordHash: await hashPassword(data.password),
    role: data.role,
    permissions,
  });
  await audit(req, "create", "user", String(user._id), { email: user.email, role: user.role });
  return sanitizeUser(user);
}

export async function updateUser(id: string, data: { name?: string; role?: string; status?: string }, req: Request) {
  const user = await User.findById(id);
  if (!user) throw new NotFoundError("User");

  if (data.name !== undefined) user.name = data.name;
  if (data.status !== undefined) user.status = data.status as "active" | "inactive";
  if (data.role !== undefined) {
    if (!ROLE_DEFINITIONS[data.role]) throw new ValidationError(`Unknown role: ${data.role}`);
    user.role = data.role;
    user.permissions = ROLE_DEFINITIONS[data.role]?.permissions ?? [];
  }
  await user.save();
  await audit(req, "update", "user", id, { role: user.role, status: user.status });
  return sanitizeUser(user);
}

export async function deleteUser(id: string, req: Request) {
  const user = await User.findById(id);
  if (!user) throw new NotFoundError("User");
  await user.deleteOne();
  await audit(req, "delete", "user", id, { email: user.email });
  return { ok: true };
}

export async function resetUserPassword(id: string, newPassword: string, req: Request) {
  const user = await User.findById(id);
  if (!user) throw new NotFoundError("User");
  user.passwordHash = await hashPassword(newPassword);
  user.refreshTokens = [];
  await user.save();
  await audit(req, "reset_password", "user", id);
  return { ok: true };
}
