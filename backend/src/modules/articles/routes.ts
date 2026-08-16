import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../utils/async-handler";
import { validate } from "../../middleware/validate";
import { requireAuth, type AuthRequest } from "../../middleware/auth";
import { requirePermission } from "../../middleware/rbac";
import { viewLimiter, adminLimiter } from "../../middleware/rate-limit";
import { ok, created } from "../../utils/api";
import * as articles from "./service";
import { Redirect } from "../../models/redirect";
import { NotFoundError } from "../../utils/errors";

/* ── Public ── */

export const publicRouter = Router();

const listQuery = z.object({
  page: z.coerce.number().int().positive().optional(),
  pageSize: z.coerce.number().int().positive().max(50).optional(),
  category: z.string().optional(),
  tag: z.string().optional(),
  author: z.string().optional(),
  type: z.enum(["news", "opinion", "sponsored", "video", "photo", "feature"]).optional(),
  sort: z.enum(["newest", "oldest", "views"]).optional(),
});

publicRouter.get(
  "/",
  validate({ query: listQuery }),
  asyncHandler(async (req, res) => {
    const result = await articles.listPublic(req.query);
    ok(res, result.items, { total: result.total, page: result.page, pageSize: result.pageSize, totalPages: Math.max(1, Math.ceil(result.total / result.pageSize)) });
  }),
);

publicRouter.get(
  "/latest",
  asyncHandler(async (req, res) => {
    ok(res, await articles.latest(Number(req.query.limit) || 12, req.query.exclude as string | undefined));
  }),
);

publicRouter.get(
  "/featured",
  asyncHandler(async (_req, res) => {
    ok(res, await articles.featured());
  }),
);

publicRouter.get(
  "/editors-picks",
  asyncHandler(async (_req, res) => {
    ok(res, await articles.editorsPicks());
  }),
);

publicRouter.get(
  "/trending",
  asyncHandler(async (req, res) => {
    ok(res, await articles.trending(Number(req.query.limit) || 6));
  }),
);

publicRouter.get(
  "/most-read",
  validate({ query: z.object({ period: z.enum(["today", "week", "month"]).optional(), limit: z.coerce.number().int().max(20).optional() }) }),
  asyncHandler(async (req, res) => {
    const period = (req.query.period as "today" | "week" | "month") ?? "today";
    ok(res, await articles.mostRead(period, Number(req.query.limit) || 5));
  }),
);

publicRouter.get(
  "/related",
  validate({ query: z.object({ id: z.string(), limit: z.coerce.number().int().max(10).optional() }) }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.related(String(req.query.id), Number(req.query.limit) || 3));
  }),
);

publicRouter.post(
  "/:id/view",
  viewLimiter,
  validate({ params: z.object({ id: z.string() }) }),
  asyncHandler(async (req, res) => {
    await articles.recordView(String(req.params.id), req);
    const cookie = articles.takeViewCookie(req);
    if (cookie) res.setHeader("Set-Cookie", cookie);
    ok(res, { ok: true });
  }),
);

publicRouter.get(
  "/:slug",
  asyncHandler(async (req, res) => {
    try {
      ok(res, await articles.getPublicBySlug(String(req.params.slug)));
    } catch (err) {
      // Old-slug redirect support.
      const redirect = await Redirect.findOne({ from: String(req.params.slug) }).lean();
      if (redirect) {
        res.redirect(redirect.type, `/api/v1/articles/${redirect.to}`);
        return;
      }
      if (err instanceof NotFoundError) throw err;
      throw new NotFoundError("Article");
    }
  }),
);

/* ── Admin ── */

export const adminRouter = Router();
adminRouter.use(requireAuth, adminLimiter);

const localizedField = z.object({ en: z.string().default(""), km: z.string().default("") });
const articleInputSchema = z.object({
  title: localizedField,
  slug: z.string().optional(),
  subtitle: localizedField.optional(),
  excerpt: localizedField,
  content: z.array(z.record(z.unknown())).default([]),
  category: z.string().min(1),
  subcategory: z.string().optional(),
  author: z.string().optional(),
  tags: z.array(z.string()).optional(),
  featuredImage: z.string().optional(),
  gallery: z.array(z.string()).optional(),
  video: z
    .object({ url: z.string().optional(), duration: z.string().optional(), thumbnailId: z.string().optional() })
    .optional(),
  type: z.enum(["news", "opinion", "sponsored", "video", "photo", "feature"]).default("news"),
  seo: z
    .object({
      title: localizedField.optional(),
      description: localizedField.optional(),
      canonical: z.string().optional(),
      robots: z.string().optional(),
    })
    .optional(),
  social: z.object({ title: localizedField.optional(), description: localizedField.optional(), imageId: z.string().optional() }).optional(),
  flags: z.object({ featured: z.boolean().optional(), editorsPick: z.boolean().optional(), breaking: z.boolean().optional() }).optional(),
  sponsoredBy: z.string().optional(),
});

const adminListQuery = z.object({
  page: z.coerce.number().int().positive().optional(),
  pageSize: z.coerce.number().int().positive().max(100).optional(),
  status: z.enum(["draft", "in_review", "approved", "scheduled", "published", "rejected", "archived"]).optional(),
  category: z.string().optional(),
  author: z.string().optional(),
  q: z.string().optional(),
});

adminRouter.get(
  "/",
  requirePermission("articles.read"),
  validate({ query: adminListQuery }),
  asyncHandler(async (req, res) => {
    const result = await articles.listAdmin(req.query);
    ok(res, { items: result.items, total: result.total, page: result.page, pageSize: result.pageSize, totalPages: result.totalPages, hasNextPage: result.hasNextPage });
  }),
);

adminRouter.get(
  "/homepage-config",
  requirePermission("articles.read"),
  asyncHandler(async (_req, res) => {
    ok(res, await articles.getHomepageConfig());
  }),
);

adminRouter.put(
  "/homepage-config",
  requirePermission("articles.update"),
  validate({ body: z.record(z.unknown()) }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.setHomepageConfig(req.body, req));
  }),
);

adminRouter.post(
  "/",
  requirePermission("articles.create"),
  validate({ body: articleInputSchema }),
  asyncHandler(async (req, res) => {
    const article = await articles.createArticle(req.body, String((req as AuthRequest).user!._id), req);
    created(res, article);
  }),
);

adminRouter.get(
  "/:id/revisions",
  requirePermission("articles.read"),
  validate({ params: z.object({ id: z.string() }) }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.listRevisions(String(req.params.id)));
  }),
);

adminRouter.get(
  "/:id/revisions/:revisionId",
  requirePermission("articles.read"),
  validate({ params: z.object({ id: z.string(), revisionId: z.string() }) }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.getRevision(String(req.params.id), String(req.params.revisionId)));
  }),
);

adminRouter.post(
  "/:id/revisions/:revisionId/restore",
  requirePermission("articles.update"),
  validate({ params: z.object({ id: z.string(), revisionId: z.string() }) }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.restoreRevision(String(req.params.id), String(req.params.revisionId), String((req as AuthRequest).user!._id), req));
  }),
);

adminRouter.post(
  "/:id/preview-token",
  requirePermission("articles.read"),
  validate({ params: z.object({ id: z.string() }) }),
  asyncHandler(async (req, res) => {
    ok(res, { token: articles.createPreviewToken(String(req.params.id)) });
  }),
);

adminRouter.get(
  "/preview/:id",
  validate({
    params: z.object({ id: z.string() }),
    query: z.object({ token: z.string() }),
  }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.getPreview(String(req.params.id), String(req.query.token)));
  }),
);

const byId = z.object({ id: z.string() });

adminRouter.patch(
  "/:id",
  requirePermission("articles.update"),
  validate({ params: byId, body: articleInputSchema }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.updateArticle(String(req.params.id), req.body, String((req as AuthRequest).user!._id), req));
  }),
);

adminRouter.post("/:id/submit", requirePermission("articles.update"), validate({ params: byId }), asyncHandler(async (req, res) => {
  ok(res, await articles.submitForReview(String(req.params.id), String((req as AuthRequest).user!._id), req));
}));

adminRouter.post(
  "/:id/review",
  requirePermission("articles.review"),
  validate({ params: byId, body: z.object({ decision: z.enum(["approve", "reject"]), note: z.string().optional() }) }),
  asyncHandler(async (req, res) => {
    const { decision, note } = req.body as { decision: "approve" | "reject"; note?: string };
    ok(res, await articles.review(String(req.params.id), decision, note, String((req as AuthRequest).user!._id), req));
  }),
);

adminRouter.post("/:id/publish", requirePermission("articles.publish"), validate({ params: byId }), asyncHandler(async (req, res) => {
  ok(res, await articles.publish(String(req.params.id), String((req as AuthRequest).user!._id), req));
}));

adminRouter.post(
  "/:id/schedule",
  requirePermission("articles.schedule"),
  validate({ params: byId, body: z.object({ at: z.string().datetime() }) }),
  asyncHandler(async (req, res) => {
    const { at } = req.body as { at: string };
    ok(res, await articles.schedule(String(req.params.id), new Date(at), String((req as AuthRequest).user!._id), req));
  }),
);

adminRouter.post("/:id/unpublish", requirePermission("articles.publish"), validate({ params: byId }), asyncHandler(async (req, res) => {
  ok(res, await articles.unpublish(String(req.params.id), String((req as AuthRequest).user!._id), req));
}));

adminRouter.post("/:id/archive", requirePermission("articles.update"), validate({ params: byId }), asyncHandler(async (req, res) => {
  ok(res, await articles.archive(String(req.params.id), String((req as AuthRequest).user!._id), req));
}));

adminRouter.post("/:id/restore", requirePermission("articles.restore"), validate({ params: byId }), asyncHandler(async (req, res) => {
  ok(res, await articles.restore(String(req.params.id), String((req as AuthRequest).user!._id), req));
}));

adminRouter.post("/:id/duplicate", requirePermission("articles.create"), validate({ params: byId }), asyncHandler(async (req, res) => {
  ok(res, await articles.duplicate(String(req.params.id), String((req as AuthRequest).user!._id), req));
}));

adminRouter.delete("/:id", requirePermission("articles.delete"), validate({ params: byId }), asyncHandler(async (req, res) => {
  ok(res, await articles.softDelete(String(req.params.id), String((req as AuthRequest).user!._id), req));
}));

adminRouter.get(
  "/:id",
  requirePermission("articles.read"),
  validate({ params: byId }),
  asyncHandler(async (req, res) => {
    ok(res, await articles.getAdmin(String(req.params.id)));
  }),
);
