import { createApp } from "./app";
import { env } from "./config/env";
import { connectInfra, disconnectInfra } from "./config/db";
import { startJobs, stopJobs } from "./jobs";
import { logger } from "./utils/logger";

async function main() {
  await connectInfra();
  await startJobs();

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, "Sovann backend listening");
  });

  const shutdown = async (signal: string) => {
    logger.info({ signal }, "Shutting down");
    stopJobs();
    server.close();
    await disconnectInfra();
    process.exit(0);
  };
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
  process.on("SIGINT", () => void shutdown("SIGINT"));
}

main().catch((err) => {
  logger.error({ err: err instanceof Error ? err.message : err }, "Fatal startup error");
  process.exit(1);
});
