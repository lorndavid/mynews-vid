import crypto from "node:crypto";
import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { pinoHttp } from "pino-http";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env";
import { logger } from "./utils/logger";
import { healthStatus } from "./config/db";
import { publicLimiter } from "./middleware/rate-limit";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import { swaggerSpec } from "./swagger";

import authRoutes from "./modules/auth/routes";
import usersRoutes from "./modules/users/routes";
import { publicRouter as articlesPublic, adminRouter as articlesAdmin } from "./modules/articles/routes";
import { publicRouter as categoriesPublic, adminRouter as categoriesAdmin } from "./modules/categories/routes";
import { publicRouter as tagsPublic, adminRouter as tagsAdmin } from "./modules/tags/routes";
import { publicRouter as authorsPublic, adminRouter as authorsAdmin } from "./modules/authors/routes";
import mediaAdmin from "./modules/media/routes";
import { publicRouter as commentsPublic, adminRouter as commentsAdmin } from "./modules/comments/routes";
import { publicRouter as adsPublic, adminRouter as adsAdmin } from "./modules/advertisements/routes";
import { publicRouter as sponsorsPublic, adminRouter as sponsorsAdmin } from "./modules/sponsors/routes";
import { publicRouter as breakingPublic, adminRouter as breakingAdmin } from "./modules/breaking-news/routes";
import analyticsAdmin from "./modules/analytics/routes";
import { publicRouter as searchPublic, adminRouter as searchAdmin } from "./modules/search/routes";
import notificationsRouter from "./modules/notifications/routes";
import { publicRouter as settingsPublic, siteConfigRouter, adminRouter as settingsAdmin } from "./modules/settings/routes";
import { publicRouter as tickerPublic, adminRouter as tickerAdmin } from "./modules/live-ticker/routes";
import auditRouter from "./modules/audit/routes";
import { publicRouter as newsletterPublic, adminRouter as newsletterAdmin } from "./modules/newsletter/routes";
import { publicRouter as homepagePublic } from "./modules/homepage/routes";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");

  app.use(
    pinoHttp({
      logger,
      genReqId: (req: Request) => (req.headers["x-request-id"] as string | undefined) ?? crypto.randomUUID(),
      customLogLevel: (_req, res) => (res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info"),
    }),
  );
  app.use(helmet());
  // CORS: configured frontend/admin origins plus any localhost dev port so a
  // locally-run admin/frontend (npm run dev on any port, e.g. 3002) works.
  const localhostOrigin = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
  app.use(
    cors({
      origin(origin, cb) {
        if (!origin) return cb(null, true);
        if (origin === env.FRONTEND_URL || origin === env.ADMIN_URL) return cb(null, true);
        if (localhostOrigin.test(origin)) return cb(null, true);
        return cb(null, false);
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
    }),
  );
  app.use(cookieParser());
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true, limit: "2mb" }));

  // Health check (used by Docker healthchecks).
  app.get("/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", services: healthStatus(), time: new Date().toISOString() });
  });

  // Swagger / OpenAPI docs.
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, { customSiteTitle: "Sovann News API" }));

  const api = express.Router();
  api.use(publicLimiter);

  api.use("/auth", authRoutes);
  api.use("/articles", articlesPublic);
  api.use("/categories", categoriesPublic);
  api.use("/tags", tagsPublic);
  api.use("/authors", authorsPublic);
  api.use("/comments", commentsPublic);
  api.use("/advertisements", adsPublic);
  api.use("/sponsored", sponsorsPublic);
  api.use("/breaking-news", breakingPublic);
  api.use("/search", searchPublic);
  api.use("/settings", settingsPublic);
  api.use("/site", siteConfigRouter);
  api.use("/live-ticker", tickerPublic);
  api.use("/newsletter", newsletterPublic);
  api.use("/homepage", homepagePublic);

  const admin = express.Router();
  admin.use("/articles", articlesAdmin);
  admin.use("/users", usersRoutes);
  admin.use("/media", mediaAdmin);
  admin.use("/categories", categoriesAdmin);
  admin.use("/tags", tagsAdmin);
  admin.use("/authors", authorsAdmin);
  admin.use("/comments", commentsAdmin);
  admin.use("/ads", adsAdmin);
  admin.use("/sponsors", sponsorsAdmin);
  admin.use("/breaking-news", breakingAdmin);
  admin.use("/analytics", analyticsAdmin);
  admin.use("/search", searchAdmin);
  admin.use("/notifications", notificationsRouter);
  admin.use("/settings", settingsAdmin);
  admin.use("/live-ticker", tickerAdmin);
  admin.use("/audit-logs", auditRouter);
  admin.use("/newsletter", newsletterAdmin);
  api.use("/admin", admin);

  app.use("/api/v1", api);

  app.use(notFoundHandler);
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => errorHandler(err, _req, res, next));

  return app;
}
