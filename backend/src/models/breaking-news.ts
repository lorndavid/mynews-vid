import mongoose from "mongoose";
import type { Localized } from "./category";

export type BreakingStatus = "draft" | "scheduled" | "active" | "inactive";

export interface BreakingNewsDoc {
  _id: mongoose.Types.ObjectId;
  headline: Localized;
  article?: mongoose.Types.ObjectId | null;
  priority: number;
  status: BreakingStatus;
  startsAt?: Date | null;
  endsAt?: Date | null;
  createdBy?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const breakingSchema = new mongoose.Schema<BreakingNewsDoc>(
  {
    headline: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, required: true },
    article: { type: mongoose.Schema.Types.ObjectId, ref: "Article", default: null },
    priority: { type: Number, default: 0 },
    status: { type: String, enum: ["draft", "scheduled", "active", "inactive"], default: "draft", index: true },
    startsAt: { type: Date, default: null },
    endsAt: { type: Date, default: null },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true },
);

breakingSchema.index({ status: 1, priority: -1, startsAt: 1 });

export const BreakingNews = (mongoose.models["BreakingNews"] as mongoose.Model<BreakingNewsDoc>) ?? mongoose.model<BreakingNewsDoc>("BreakingNews", breakingSchema);
