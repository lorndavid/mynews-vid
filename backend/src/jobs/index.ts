import { analyticsQueue } from "./queue";
import { startPublishWorker, reenqueueScheduled } from "./publish-worker";
import { startAnalyticsWorker } from "./analytics-worker";
import { logger } from "../utils/logger";

let intervals: NodeJS.Timeout[] = [];

export async function startJobs(): Promise<void> {
  if (process.env.NODE_ENV === "test") return;

  startPublishWorker();
  startAnalyticsWorker();
  await reenqueueScheduled();

  // Periodic analytics: flush view counters every 2 min, trending every 5 min.
  intervals.push(setInterval(() => analyticsQueue.add("aggregate", { type: "aggregate-views" }), 2 * 60_000));
  intervals.push(setInterval(() => analyticsQueue.add("trending", { type: "recompute-trending" }), 5 * 60_000));
  analyticsQueue.add("aggregate", { type: "aggregate-views" }).catch(() => undefined);
  analyticsQueue.add("trending", { type: "recompute-trending" }).catch(() => undefined);

  logger.info("Background jobs started");
}

export function stopJobs(): void {
  for (const i of intervals) clearInterval(i);
  intervals = [];
}
