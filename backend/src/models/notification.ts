import mongoose from "mongoose";
import type { Localized } from "./category";

export type NotificationType =
  | "article_submitted"
  | "article_review"
  | "article_scheduled"
  | "article_published"
  | "publication_failed"
  | "comment_pending"
  | "ad_expired"
  | "system";

export interface NotificationDoc {
  _id: mongoose.Types.ObjectId;
  user?: mongoose.Types.ObjectId | null; // null → broadcast to all admins
  type: NotificationType;
  title: Localized;
  message: Localized;
  resource?: string;
  resourceId?: string;
  read: boolean;
  createdAt: Date;
}

const notificationSchema = new mongoose.Schema<NotificationDoc>(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null, index: true },
    type: { type: String, enum: ["article_submitted", "article_review", "article_scheduled", "article_published", "publication_failed", "comment_pending", "ad_expired", "system"], default: "system" },
    title: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    message: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    resource: { type: String },
    resourceId: { type: String },
    read: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

notificationSchema.index({ user: 1, read: 1, createdAt: -1 });

export const Notification = (mongoose.models["Notification"] as mongoose.Model<NotificationDoc>) ?? mongoose.model<NotificationDoc>("Notification", notificationSchema);
