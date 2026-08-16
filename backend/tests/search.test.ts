import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import type { Express } from "express";
import { makeApp, setupTestDb, teardownTestDb, EDITOR, seedCategory } from "./helpers";
import { Article } from "../src/models/article";

let app: Express;

beforeAll(async () => {
  await setupTestDb();
  const cat = await seedCategory("world", "World", "ពិភពលោក");
  await Article.create({
    slug: "khmer-cuisine-goes-global",
    title: { en: "Khmer cuisine goes global", km: "ម្ហូបខ្មែរឆ្ពោះទៅសកល" },
    excerpt: { en: "Cambodian food", km: "អាហារកម្ពុជា" },
    category: cat._id,
    content: [{ type: "paragraph", text: { en: "Taste of Cambodia", km: "រសជាតិកម្ពុជា" } }],
    status: "published",
    publishedAt: new Date(),
    flags: {},
    stats: { views: 5, likes: 0, shares: 0, trendingScore: 0 },
    readingTime: 1,
  });
  await Article.create({
    slug: "tech-startups-phnom-penh",
    title: { en: "Tech startups in Phnom Penh", km: "ស្តាតធាប់បច្ចេកវិទ្យានៅភ្នំពេញ" },
    excerpt: { en: "Technology", km: "បច្ចេកវិទ្យា" },
    category: cat._id,
    content: [],
    status: "draft",
    flags: {},
    stats: { views: 0, likes: 0, shares: 0, trendingScore: 0 },
    readingTime: 1,
  });
  app = makeApp();
});

afterAll(async () => {
  await teardownTestDb();
});

describe("search", () => {
  it("finds published articles by English term", async () => {
    const res = await request(app).get("/api/v1/search").query({ q: "cuisine" });
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].slug).toBe("khmer-cuisine-goes-global");
  });

  it("finds published articles by Khmer term", async () => {
    const res = await request(app).get("/api/v1/search").query({ q: "ម្ហូប" });
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
  });

  it("never returns drafts", async () => {
    const res = await request(app).get("/api/v1/search").query({ q: "startups" });
    expect(res.body.data.length).toBe(0);
  });

  it("validates the query string", async () => {
    const res = await request(app).get("/api/v1/search").query({ sort: "bogus" });
    expect(res.status).toBe(400);
  });
});
