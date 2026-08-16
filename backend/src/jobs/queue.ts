import { Queue } from "bullmq";
import { env } from "../config/env";
import { redis } from "../config/db";

const connection = {
  host: new URL(env.REDIS_URL).hostname,
  port: Number(new URL(env.REDIS_URL).port || 6379),
};

function makeQueue<T>(name: string): Queue<T, void, string> {
  const queue = new Queue<T, void, string>(name, { connection });
  // Never crash the process when Redis is briefly unavailable.
  queue.on("error", () => undefined);
  return queue;
}

export const publishQueue = makeQueue<{ articleId: string }>("article-publish");
export const analyticsQueue = makeQueue<{ type: "aggregate-views" | "recompute-trending" }>("analytics");

const ready = () => redis.status === "ready";

/** Schedule an article to be published at `at`. No-op until Redis is up. */
export async function schedulePublish(articleId: string, at: Date): Promise<void> {
  if (!ready()) return;
  await publishQueue.add(
    "publish",
    { articleId },
    { delay: Math.max(0, at.getTime() - Date.now()), jobId: `publish-${articleId}`, removeOnComplete: 1000, removeOnFail: 5000 },
  );
}

export async function cancelScheduledPublish(articleId: string): Promise<void> {
  if (!ready()) return;
  await publishQueue.remove(`publish-${articleId}`);
}

export async function enqueueAnalytics(type: "aggregate-views" | "recompute-trending"): Promise<void> {
  if (!ready()) return;
  await analyticsQueue.add("run", { type });
}
