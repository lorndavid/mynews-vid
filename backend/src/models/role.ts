import mongoose from "mongoose";

export interface RoleDoc {
  _id: mongoose.Types.ObjectId;
  name: string;
  description: string;
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
}

const roleSchema = new mongoose.Schema<RoleDoc>(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    permissions: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const Role = (mongoose.models["Role"] as mongoose.Model<RoleDoc>) ?? mongoose.model<RoleDoc>("Role", roleSchema);

/** Canonical permission catalog — single source of truth for the UI + RBAC. */
export const PERMISSIONS = [
  "articles.read",
  "articles.create",
  "articles.update",
  "articles.delete",
  "articles.publish",
  "articles.schedule",
  "articles.review",
  "articles.restore",
  "users.read",
  "users.create",
  "users.update",
  "users.delete",
  "media.read",
  "media.upload",
  "media.update",
  "media.delete",
  "categories.read",
  "categories.manage",
  "tags.read",
  "tags.manage",
  "authors.read",
  "authors.manage",
  "comments.read",
  "comments.moderate",
  "ads.read",
  "ads.create",
  "ads.update",
  "ads.delete",
  "analytics.read",
  "settings.update",
  "audit.read",
  "breaking.create",
  "newsletter.read",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

/** Default role → permission mapping (seeded into the Role collection). */
export const ROLE_DEFINITIONS: Record<string, { description: string; permissions: string[] }> = {
  SUPER_ADMIN: { description: "Full system control", permissions: [...PERMISSIONS] },
  ADMIN: {
    description: "Manages the platform day to day",
    permissions: [
      "articles.read", "articles.create", "articles.update", "articles.delete", "articles.publish", "articles.schedule", "articles.review", "articles.restore",
      "users.read", "users.update",
      "media.read", "media.upload", "media.update", "media.delete",
      "categories.read", "categories.manage",
      "tags.read", "tags.manage",
      "authors.read", "authors.manage",
      "comments.read", "comments.moderate",
      "ads.read", "ads.create", "ads.update", "ads.delete",
      "analytics.read", "settings.update", "audit.read", "breaking.create", "newsletter.read",
    ],
  },
  EDITOR: {
    description: "Reviews and publishes articles",
    permissions: [
      "articles.read", "articles.create", "articles.update", "articles.publish", "articles.schedule", "articles.review", "articles.restore",
      "media.read", "media.upload", "media.update",
      "categories.read", "tags.read", "authors.read",
      "comments.read", "comments.moderate",
      "ads.read", "analytics.read", "breaking.create",
    ],
  },
  WRITER: {
    description: "Creates and edits drafts",
    permissions: ["articles.read", "articles.create", "articles.update", "media.read", "media.upload", "categories.read", "tags.read", "authors.read"],
  },
  MODERATOR: {
    description: "Moderates comments",
    permissions: ["comments.read", "comments.moderate", "articles.read"],
  },
  AD_MANAGER: {
    description: "Manages advertisements and sponsors",
    permissions: ["ads.read", "ads.create", "ads.update", "ads.delete", "media.read", "media.upload", "articles.read", "analytics.read"],
  },
  ANALYST: {
    description: "Read-only analytics access",
    permissions: ["analytics.read", "articles.read"],
  },
};
