import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import type { Express } from "express";
import { makeApp, setupTestDb, teardownTestDb, EDITOR, seedCategory } from "./helpers";

let app: Express;

beforeAll(async () => {
  await setupTestDb();
  await seedCategory("cambodia", "Cambodia", "កម្ពុជា");
  app = makeApp();
});

afterAll(async () => {
  await teardownTestDb();
});

const ARTICLE = {
  title: { en: "Test headline", km: "ចំណងជើងសាកល្បង" },
  excerpt: { en: "Excerpt", km: "សេចក្តីសង្ខេប" },
  category: "cambodia",
  content: [{ type: "paragraph", text: { en: "Body text", km: "អត្ថបទ" } }],
};

async function loginAs(creds: { email: string; password: string }) {
  const login = await request(app).post("/api/v1/auth/login").send(creds);
  return login.headers["set-cookie"] as unknown as string[];
}

describe("article lifecycle", () => {
  it("creates a draft as editor", async () => {
    const cookies = await loginAs(EDITOR);
    const res = await request(app).post("/api/v1/admin/articles").set("Cookie", cookies).send(ARTICLE);
    expect(res.status).toBe(201);
    expect(res.body.data.status).toBe("draft");
    expect(res.body.data.slug).toBeTruthy();
    expect(res.body.data.title.en).toBe("Test headline");
  });

  it("drafts are not publicly visible", async () => {
    const res = await request(app).get("/api/v1/articles/latest");
    expect(res.body.data.length).toBe(0);
  });

  it("runs the full workflow: submit → approve → publish → public", async () => {
    const cookies = await loginAs(EDITOR);
    const created = await request(app).post("/api/v1/admin/articles").set("Cookie", cookies).send(ARTICLE);
    const id = created.body.data.id;

    const submitted = await request(app).post(`/api/v1/admin/articles/${id}/submit`).set("Cookie", cookies);
    expect(submitted.body.data.status).toBe("in_review");

    const approved = await request(app).post(`/api/v1/admin/articles/${id}/review`).set("Cookie", cookies).send({ decision: "approve" });
    expect(approved.body.data.status).toBe("approved");

    const published = await request(app).post(`/api/v1/admin/articles/${id}/publish`).set("Cookie", cookies);
    expect(published.body.data.status).toBe("published");
    expect(published.body.data.publishedAt).toBeTruthy();

    const latest = await request(app).get("/api/v1/articles/latest");
    expect(latest.body.data.length).toBeGreaterThanOrEqual(1);

    const bySlug = await request(app).get(`/api/v1/articles/${published.body.data.slug}`);
    expect(bySlug.status).toBe(200);
    expect(bySlug.body.data.status).toBeUndefined(); // public DTO must not leak status
    expect(bySlug.body.data.category).toBe("cambodia");
  });

  it("rejects a submission and allows resubmission from rejected", async () => {
    const cookies = await loginAs(EDITOR);
    const created = await request(app).post("/api/v1/admin/articles").set("Cookie", cookies).send({ ...ARTICLE, title: { en: "Second", km: "ទីពីរ" } });
    const id = created.body.data.id;

    await request(app).post(`/api/v1/admin/articles/${id}/submit`).set("Cookie", cookies);
    const rejected = await request(app).post(`/api/v1/admin/articles/${id}/review`).set("Cookie", cookies).send({ decision: "reject", note: "Needs more sources" });
    expect(rejected.body.data.status).toBe("rejected");

    const resubmitted = await request(app).post(`/api/v1/admin/articles/${id}/submit`).set("Cookie", cookies);
    expect(resubmitted.body.data.status).toBe("in_review");
  });

  it("records revisions through the workflow", async () => {
    const cookies = await loginAs(EDITOR);
    const created = await request(app).post("/api/v1/admin/articles").set("Cookie", cookies).send({ ...ARTICLE, title: { en: "Third", km: "ទីបី" } });
    const id = created.body.data.id;

    await request(app).post(`/api/v1/admin/articles/${id}/submit`).set("Cookie", cookies);

    const revisions = await request(app).get(`/api/v1/admin/articles/${id}/revisions`).set("Cookie", cookies);
    expect(revisions.body.data.length).toBeGreaterThanOrEqual(2); // created + submitted
    const latest = revisions.body.data[0];
    expect(latest.version).toBeGreaterThanOrEqual(2);
  });
});
