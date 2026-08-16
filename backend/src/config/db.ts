import mongoose from "mongoose";
import Redis from "ioredis";
import { Client as MinioClient } from "minio";
import { env } from "./env";
import { logger } from "../utils/logger";

export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: 2,
  lazyConnect: true,
});
// ioredis requires an error handler; log gracefully instead of crashing.
redis.on("error", (err) => {
  if (env.NODE_ENV !== "test") logger.warn({ err: err.message }, "Redis connection issue");
});

export const minio = new MinioClient({
  endPoint: env.MINIO_ENDPOINT,
  port: env.MINIO_PORT,
  useSSL: env.MINIO_USE_SSL === "true",
  accessKey: env.MINIO_ACCESS_KEY,
  secretKey: env.MINIO_SECRET_KEY,
});

/** Connect MongoDB, Redis and ensure the media bucket exists. */
export async function connectInfra(): Promise<void> {
  await mongoose.connect(env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  logger.info({ uri: env.MONGO_URI.replace(/\/\/.*@/, "//***@") }, "MongoDB connected");

  if (env.NODE_ENV !== "test") {
    await redis.connect();
    logger.info("Redis connected");

    const exists = await minio.bucketExists(env.MINIO_BUCKET);
    if (!exists) {
      await minio.makeBucket(env.MINIO_BUCKET);
      logger.info({ bucket: env.MINIO_BUCKET }, "MinIO bucket created");
    }
    // Public read policy so media URLs resolve directly from MinIO.
    const policy = {
      Version: "2012-10-17",
      Statement: [
        {
          Effect: "Allow",
          Principal: { AWS: ["*"] },
          Action: ["s3:GetObject"],
          Resource: [`arn:aws:s3:::${env.MINIO_BUCKET}/*`],
        },
      ],
    };
    await minio.setBucketPolicy(env.MINIO_BUCKET, JSON.stringify(policy));
  }
}

export async function disconnectInfra(): Promise<void> {
  await mongoose.disconnect();
  if (redis.status === "ready") await redis.quit();
}

export function healthStatus() {
  return {
    mongodb: mongoose.connection.readyState === 1 ? "ok" : "down",
    redis: redis.status === "ready" ? "ok" : "down",
    minio: "ok",
  };
}
