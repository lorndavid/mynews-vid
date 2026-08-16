import { Worker, type Job } from "bullmq";
import { env } from "../config/env";
import { Article } from "../models/article";
import { cacheDel, cacheDelPattern } from "../utils/cache";
import { logger } from "../utils/logger";
import { notifyBroadcast } from "../modules/notifications/service";

const connection = {
  host: new URL(env.REDIS_URL).hostname,
  port: Number(new URL(env.REDIS_URL).port || 6379),
};

export function startPublishWorker(): Worker {
  const worker = new Worker<{ articleId: string }>(
    "article-publish",
    async (job: Job<{ articleId: string }>) => {
      const article = await Article.findById(job.data.articleId);
      if (!article || article.deletedAt) {
        logger.warn({ articleId: job.data.articleId }, "Scheduled publish skipped: article missing");
        return;
      }
      if (article.status !== "scheduled") {
        logger.info({ articleId: job.data.articleId, status: article.status }, "Scheduled publish skipped: status changed");
        return;
      }

      article.status = "published";
      article.publishedAt = article.scheduledAt ?? new Date();
      article.scheduledAt = null;
      await article.save();

      await cacheDelPattern("latest:*");
      await cacheDelPattern("category:*");
      await cacheDel("featured", "homepage", "trending", "most-read:today", "most-read:week", "most-read:month");

      await notifyBroadcast(
        "article_published",
        { en: "Article published", km: "អត្ថបទត្រូវបានផ្សាយ" },
        { en: `"${article.title.en || article.title.km}" is now live`, km: `អត្ថបទ "${article.title.km || article.title.en}" ត្រូវបានផ្សាយជាសាធារណៈ` },
        "article",
        String(article._id),
      );
      logger.info({ articleId: job.data.articleId, slug: article.slug }, "Scheduled article published");
    },
    { connection, concurrency: 5 },
  );

  worker.on("failed", (job, err) => {
    logger.error({ articleId: job?.data?.articleId, err: err.message }, "Scheduled publish failed");
    notifyBroadcast(
      "publication_failed",
      { en: "Publication failed", km: "ការផ្សាយបរាជ័យ" },
      { en: err.message, km: err.message },
      "article",
      job?.data?.articleId,
    ).catch(() => undefined);
  });

  return worker;
}

/** Re-enqueue future scheduled articles after a restart (jobs survive restarts). */
export async function reenqueueScheduled(): Promise<void> {
  const pending = await Article.find({
    status: "scheduled",
    scheduledAt: { $gt: new Date() },
    deletedAt: null,
  })
    .select("_id scheduledAt")
    .lean();

  const { schedulePublish } = await import("./queue");
  for (const article of pending) {
    await schedulePublish(String(article._id), article.scheduledAt as Date);
  }
  if (pending.length > 0) logger.info({ count: pending.length }, "Re-enqueued scheduled publications");
}
