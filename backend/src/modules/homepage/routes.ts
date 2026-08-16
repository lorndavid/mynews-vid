import { Router } from "express";
import { asyncHandler } from "../../utils/async-handler";
import { ok } from "../../utils/api";
import * as homepage from "./service";

export const publicRouter = Router();

/**
 * One optimized request for the entire homepage: breaking, hero, latest,
 * category sections, video/photo rails, most-read, picks, sponsored and ads.
 * Cached in Redis (90s TTL) and invalidated when content is published.
 */
publicRouter.get("/", asyncHandler(async (_req, res) => {
  ok(res, await homepage.getHomepage());
}));
