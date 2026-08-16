import { Worker, type Job } from "bullmq";
import { env } from "../config/env";
import { redis } from "../config/db";
import { ArticleView } from "../models/article-view";
import { Article } from "../models/article";
import { cacheDel, cacheSet } from "../utils/cache";
import { dayKey } from "../utils/time";
import { logger } from "../utils/logger";

const connection = {
  host: new URL(env.REDIS_URL).hostname,
  port: Number(new URL(env.REDIS_URL).port || 6379),
};

/**
 * Flush Redis per-article daily counters into ArticleView + article stats.
 * Runs on an interval; cheap and bounded.
 */
export async function aggregateViews(): Promise<number> {
  const day = dayKey();
  const keys = await redis.keys(`views:*:${day}`);
  let processed = 0;
  for (const key of keys) {
    const articleId = key.split(":")[1];
    if (!articleId) continue;
    const count = Number(await redis.get(key)) || 0;
    if (count <= 0) continue;

    await ArticleView.findOneAndUpdate(
      { article: articleId, day },
      { $inc: { count } },
      { upsert: true, setDefaultsOnInsert: true },
    );
    await Article.updateOne({ _id: articleId }, { $inc: { "stats.views": count } });
    await redis.del(key);
    processed++;
  }
  return processed;
}

/**
 * Recompute trending scores. Score = weighted recent views + engagement,
 * with a recency decay — configurable constants.
 */
export async function recomputeTrending(): Promise<void> {
  const now = Date.now();
  const day = dayKey();
  const dayStart = new Date(now - 24 * 3600_000);

  const recentViews = await ArticleView.aggregate<{ _id: string; views: number }>([
    { $match: { day: { $gte: day } } },
    { $group: { _id: "$article", views: { $sum: "$count" } } },
  ]);

  const articles = await Article.find({ status: "published", deletedAt: null })
    .select("_id stats flags publishedAt type")
    .lean();

  const scoreOf = (a: (typeof articles)[number], recent: number) => {
    const recentViewsWeight = Math.log1p(recent) * 4;
    const engagementWeight = Math.log1p((a.stats?.shares ?? 0) + (a.stats?.likes ?? 0) * 2) * 2;
    const publishedAgeHours = (now - new Date(a.publishedAt ?? now).getTime()) / 3600_000;
    const recencyDecay = Math.exp(-publishedAgeHours / 72);
    return recentViewsWeight + engagementWeight + recencyDecay;
  };

  const viewMap = new Map(recentViews.map((r) => [String(r._id), r.views]));
  const scored = articles.map((a) => ({ id: String(a._id), score: scoreOf(a, viewMap.get(String(a._id)) ?? 0) }));
  scored.sort((x, y) => y.score - x.score);

  const top = scored.slice(0, 20);
  const topIds = new Set(top.map((t) => t.id));
  for (const t of top) {
    await Article.updateOne({ _id: t.id }, { $set: { "stats.trendingScore": Math.round(t.score * 100) / 100, "flags.trending": true } });
  }
  if (topIds.size > 0) {
    await Article.updateMany({ _id: { $nin: [...topIds] }, "flags.trending": true }, { $set: { "flags.trending": false } });
  }

  await cacheSet("trending-scores", scored.slice(0, 20), 300);
  await cacheDel("trending");
  logger.info({ scored: scored.length }, "Trending recomputed");
}

export function startAnalyticsWorker(): Worker {
  const worker = new Worker<{ type: string }>(
    "analytics",
    async (job: Job<{ type: string }>) => {
      if (job.data.type === "aggregate-views") {
        const n = await aggregateViews();
        logger.debug({ processed: n }, "View aggregation complete");
      } else if (job.data.type === "recompute-trending") {
        await recomputeTrending();
      }
    },
    { connection, concurrency: 2 },
  );
  worker.on("failed", (job, err) => logger.error({ job: job?.name, err: err.message }, "Analytics job failed"));
  return worker;
}
