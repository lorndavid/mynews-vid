import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import type { Express } from "express";
import { makeApp, setupTestDb, teardownTestDb, WRITER, ADMIN, seedCategory } from "./helpers";

let app: Express;

beforeAll(async () => {
  await setupTestDb();
  await seedCategory("technology", "Technology", "បច្ចេកវិទ្យា");
  app = makeApp();
});

afterAll(async () => {
  await teardownTestDb();
});

async function loginAs(creds: { email: string; password: string }) {
  const login = await request(app).post("/api/v1/auth/login").send(creds);
  return login.headers["set-cookie"] as unknown as string[];
}

describe("RBAC", () => {
  it("denies article publishing to a writer", async () => {
    const cookies = await loginAs(WRITER);
    const created = await request(app)
      .post("/api/v1/admin/articles")
      .set("Cookie", cookies)
      .send({
        title: { en: "Writer draft", km: "សេចក្តីព្រាង" },
        excerpt: { en: "x", km: "x" },
        category: "technology",
        content: [],
      });
    expect(created.status).toBe(201);

    const res = await request(app).post(`/api/v1/admin/articles/${created.body.data.id}/publish`).set("Cookie", cookies);
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe("AUTHORIZATION_ERROR");
  });

  it("denies user management to a writer", async () => {
    const cookies = await loginAs(WRITER);
    const res = await request(app).get("/api/v1/admin/users").set("Cookie", cookies);
    expect(res.status).toBe(403);
  });

  it("allows user management to an admin", async () => {
    const cookies = await loginAs(ADMIN);
    const res = await request(app).get("/api/v1/admin/users").set("Cookie", cookies);
    expect(res.status).toBe(200);
    expect(res.body.data.items.length).toBeGreaterThanOrEqual(3);
  });

  it("rejects admin routes without authentication", async () => {
    const res = await request(app).get("/api/v1/admin/articles");
    expect(res.status).toBe(401);
  });
});
