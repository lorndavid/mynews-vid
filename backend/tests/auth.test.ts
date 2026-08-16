import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import type { Express } from "express";
import { makeApp, setupTestDb, teardownTestDb, ADMIN, EDITOR } from "./helpers";

let app: Express;

beforeAll(async () => {
  await setupTestDb();
  app = makeApp();
});

afterAll(async () => {
  await teardownTestDb();
});

describe("auth", () => {
  it("rejects invalid credentials", async () => {
    const res = await request(app).post("/api/v1/auth/login").send({ email: ADMIN.email, password: "wrong-password" });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe("AUTHENTICATION_ERROR");
  });

  it("logs in and returns a user with role permissions", async () => {
    const res = await request(app).post("/api/v1/auth/login").send(ADMIN);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.email).toBe(ADMIN.email);
    expect(res.body.data.permissions).toContain("articles.publish");
    expect(res.headers["set-cookie"]?.some((c: string) => c.startsWith("access_token="))).toBe(true);
    expect(res.headers["set-cookie"]?.some((c: string) => c.startsWith("refresh_token="))).toBe(true);
  });

  it("returns the current user via /me", async () => {
    const login = await request(app).post("/api/v1/auth/login").send(EDITOR);
    const cookies = login.headers["set-cookie"] as unknown as string[];
    const res = await request(app).get("/api/v1/auth/me").set("Cookie", cookies);
    expect(res.status).toBe(200);
    expect(res.body.data.role).toBe("EDITOR");
  });

  it("rejects /me without a token", async () => {
    const res = await request(app).get("/api/v1/auth/me");
    expect(res.status).toBe(401);
  });

  it("rotates the refresh token and revokes it on logout", async () => {
    const login = await request(app).post("/api/v1/auth/login").send(ADMIN);
    const cookies = login.headers["set-cookie"] as unknown as string[];

    const refreshed = await request(app).post("/api/v1/auth/refresh").set("Cookie", cookies);
    expect(refreshed.status).toBe(200);
    const newCookies = refreshed.headers["set-cookie"] as unknown as string[];
    expect(newCookies?.some((c: string) => c.startsWith("refresh_token="))).toBe(true);

    // The old refresh token must now be rejected (rotation).
    const replay = await request(app).post("/api/v1/auth/refresh").set("Cookie", cookies);
    expect(replay.status).toBe(401);

    const logout = await request(app).post("/api/v1/auth/logout").set("Cookie", newCookies);
    expect(logout.status).toBe(200);
    const replayAfterLogout = await request(app).post("/api/v1/auth/refresh").set("Cookie", newCookies);
    expect(replayAfterLogout.status).toBe(401);
  });
});
