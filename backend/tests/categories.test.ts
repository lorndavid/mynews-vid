import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import type { Express } from "express";
import { makeApp, setupTestDb, teardownTestDb, ADMIN, seedCategory } from "./helpers";
import { Article } from "../src/models/article";

let app: Express;

beforeAll(async () => {
  await setupTestDb();
  app = makeApp();
});

afterAll(async () => {
  await teardownTestDb();
});

async function loginAs(creds: { email: string; password: string }) {
  const login = await request(app).post("/api/v1/auth/login").send(creds);
  return login.headers["set-cookie"] as unknown as string[];
}

describe("categories", () => {
  it("lists categories publicly with bilingual names", async () => {
    await seedCategory("sports", "Sports", "កីឡា");
    const res = await request(app).get("/api/v1/categories");
    expect(res.status).toBe(200);
    const sports = res.body.data.find((c: { slug: string }) => c.slug === "sports");
    expect(sports.name.km).toBe("កីឡា");
  });

  it("creates a hierarchical category as admin", async () => {
    const cookies = await loginAs(ADMIN);
    const parent = await seedCategory("business", "Business", "ជំនួញ");
    const res = await request(app)
      .post("/api/v1/admin/categories")
      .set("Cookie", cookies)
      .send({ name: { en: "Economy", km: "សេដ្ឋកិច្ច" }, parent: String(parent._id) });
    expect(res.status).toBe(201);
    expect(res.body.data.parent).toBe(String(parent._id));
  });

  it("refuses to delete a category that is in use", async () => {
    const cookies = await loginAs(ADMIN);
    const cat = await seedCategory("health", "Health", "សុខភាព");
    await Article.create({
      slug: "health-story-test",
      title: { en: "Health story", km: "រឿងសុខភាព" },
      excerpt: { en: "", km: "" },
      category: cat._id,
      content: [],
      status: "published",
      publishedAt: new Date(),
      flags: {},
      stats: { views: 0, likes: 0, shares: 0, trendingScore: 0 },
      readingTime: 1,
    });
    const res = await request(app).delete(`/api/v1/admin/categories/${cat._id}`).set("Cookie", cookies);
    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe("CONFLICT");
  });
});
