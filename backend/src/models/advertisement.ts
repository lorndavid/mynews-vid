import mongoose from "mongoose";
import type { Localized } from "./category";

export type AdPlacement = "top-banner" | "leaderboard" | "sidebar" | "in-content" | "mobile-banner" | "homepage-feature" | "category-banner";
export type AdStatus = "draft" | "scheduled" | "active" | "paused" | "expired";

export interface AdvertisementDoc {
  _id: mongoose.Types.ObjectId;
  name: string;
  sponsor: string;
  label: Localized;
  imageId?: mongoose.Types.ObjectId | null;
  mobileImageId?: mongoose.Types.ObjectId | null;
  desktopImageId?: mongoose.Types.ObjectId | null;
  targetUrl?: string;
  openInNewTab?: boolean;
  placement: AdPlacement;
  startAt?: Date | null;
  endAt?: Date | null;
  priority: number;
  status: AdStatus;
  trackingUrl?: string;
  stats: { impressions: number; clicks: number };
  createdBy?: mongoose.Types.ObjectId | null;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const adSchema = new mongoose.Schema<AdvertisementDoc>(
  {
    name: { type: String, required: true, trim: true },
    sponsor: { type: String, default: "" },
    label: { type: { en: { type: String, default: "Advertisement" }, km: { type: String, default: "ពាណិជ្ជកម្ម" } }, default: { en: "Advertisement", km: "ពាណិជ្ជកម្ម" } },
    imageId: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    mobileImageId: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    desktopImageId: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    targetUrl: { type: String },
    openInNewTab: { type: Boolean, default: false },
    placement: { type: String, enum: ["top-banner", "leaderboard", "sidebar", "in-content", "mobile-banner", "homepage-feature", "category-banner"], required: true, index: true },
    startAt: { type: Date, default: null },
    endAt: { type: Date, default: null },
    priority: { type: Number, default: 0 },
    status: { type: String, enum: ["draft", "scheduled", "active", "paused", "expired"], default: "draft", index: true },
    trackingUrl: { type: String },
    stats: { impressions: { type: Number, default: 0 }, clicks: { type: Number, default: 0 } },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

adSchema.index({ placement: 1, status: 1, startAt: 1, endAt: 1 });

export const Advertisement = (mongoose.models["Advertisement"] as mongoose.Model<AdvertisementDoc>) ?? mongoose.model<AdvertisementDoc>("Advertisement", adSchema);
