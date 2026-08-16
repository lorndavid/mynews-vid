import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(4000),

  MONGO_URI: z.string().default("mongodb://localhost:27017/cambodia_news"),
  REDIS_URL: z.string().default("redis://localhost:6379"),

  MINIO_ENDPOINT: z.string().default("localhost"),
  MINIO_PORT: z.coerce.number().default(9000),
  MINIO_USE_SSL: z.enum(["true", "false"]).default("false"),
  MINIO_ACCESS_KEY: z.string().default("minioadmin"),
  MINIO_SECRET_KEY: z.string().default("minioadmin"),
  MINIO_BUCKET: z.string().default("news-media"),
  MINIO_PUBLIC_URL: z.string().default("http://localhost:9000"),

  JWT_ACCESS_SECRET: z.string().min(16).default("dev-access-secret-change-me-1234"),
  JWT_REFRESH_SECRET: z.string().min(16).default("dev-refresh-secret-change-me-1234"),
  JWT_ACCESS_EXPIRES: z.string().default("15m"),
  JWT_REFRESH_EXPIRES: z.string().default("7d"),
  COOKIE_SECURE: z.enum(["true", "false"]).default("false"),

  FRONTEND_URL: z.string().default("http://localhost:3000"),
  ADMIN_URL: z.string().default("http://localhost:3001"),

  MAX_UPLOAD_MB: z.coerce.number().default(15),

  SEED_ADMIN_EMAIL: z.string().email().default("admin@example.local"),
  SEED_ADMIN_PASSWORD: z.string().min(8).default("Admin123!"),
});

export type Env = z.infer<typeof envSchema>;

export const env: Env = envSchema.parse(process.env);
