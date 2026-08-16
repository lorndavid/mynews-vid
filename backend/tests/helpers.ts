import mongoose from "mongoose";
import type { Express } from "express";
import { createApp } from "../src/app";
import { Role, ROLE_DEFINITIONS } from "../src/models/role";
import { User, hashPassword } from "../src/models/user";
import { Category } from "../src/models/category";
import { Article } from "../src/models/article";
import { Tag } from "../src/models/tag";
import { Author } from "../src/models/author";

process.env.NODE_ENV = "test";
// Tests always run against a dedicated test database. The backend/.env loaded
// by vitest points at the live DB — never let tests touch it.
if (!/cambodia_news_test/.test(process.env.MONGO_URI ?? "")) {
  process.env.MONGO_URI = "mongodb://localhost:27017/cambodia_news_test";
}
process.env.JWT_ACCESS_SECRET = "test-access-secret-at-least-32-chars";
process.env.JWT_REFRESH_SECRET = "test-refresh-secret-at-least-32-chars";

export async function setupTestDb(): Promise<void> {
  // Safety: tests drop the database they connect to — never allow a non-test DB.
  const dbName = new URL(process.env.MONGO_URI!).pathname.replace(/^\//, "").replace(/\?.*$/, "");
  if (!dbName.endsWith("_test")) {
    throw new Error(`Refusing to run tests against non-test database "${dbName}". Set MONGO_URI to a *_test database.`);
  }
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(process.env.MONGO_URI!, { serverSelectionTimeoutMS: 10000 });
  }
  await mongoose.connection.dropDatabase();
  // Ensure indexes (incl. the text index used by search) exist on the fresh DB.
  await Promise.all([Article.init(), Category.init(), Tag.init(), Author.init(), User.init()]);

  for (const [name, def] of Object.entries(ROLE_DEFINITIONS)) {
    await Role.create({ name, description: def.description, permissions: def.permissions });
  }

  const mk = async (email: string, name: string, role: string, password: string) =>
    User.create({
      name,
      email,
      passwordHash: await hashPassword(password),
      role,
      permissions: ROLE_DEFINITIONS[role]!.permissions,
      status: "active",
      emailVerified: true,
    });

  await mk("admin@test.local", "Test Admin", "SUPER_ADMIN", "Password123!");
  await mk("editor@test.local", "Test Editor", "EDITOR", "Password123!");
  await mk("writer@test.local", "Test Writer", "WRITER", "Password123!");
}

export async function teardownTestDb(): Promise<void> {
  // Drop data but keep the shared connection alive — suites run single-forked
  // in one process, and disconnecting mid-run races the next suite's connect.
  await mongoose.connection.dropDatabase();
}

export function makeApp(): Express {
  return createApp();
}

export async function seedCategory(slug: string, en: string, km: string) {
  return Category.create({ slug, name: { en, km }, description: { en: "", km: "" }, status: "active" });
}

export const ADMIN = { email: "admin@test.local", password: "Password123!" };
export const EDITOR = { email: "editor@test.local", password: "Password123!" };
export const WRITER = { email: "writer@test.local", password: "Password123!" };
