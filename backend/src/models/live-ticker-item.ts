import mongoose from "mongoose";
import type { Localized } from "./category";

export type TickerStatus = "draft" | "active" | "inactive";

export interface LiveTickerItemDoc {
  _id: mongoose.Types.ObjectId;
  /** Localized announcement text (either language may be empty). */
  text: Localized;
  /** Optional link target — either an internal article or a custom URL. */
  article?: mongoose.Types.ObjectId | null;
  url?: string | null;
  priority: number;
  status: TickerStatus;
  startsAt?: Date | null;
  endsAt?: Date | null;
  sortOrder: number;
  createdBy?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const tickerSchema = new mongoose.Schema<LiveTickerItemDoc>(
  {
    text: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, required: true },
    article: { type: mongoose.Schema.Types.ObjectId, ref: "Article", default: null },
    url: { type: String, default: null },
    priority: { type: Number, default: 0 },
    status: { type: String, enum: ["draft", "active", "inactive"], default: "draft", index: true },
    startsAt: { type: Date, default: null },
    endsAt: { type: Date, default: null },
    sortOrder: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true },
);

tickerSchema.index({ status: 1, sortOrder: 1, priority: -1 });

export const LiveTickerItem =
  (mongoose.models["LiveTickerItem"] as mongoose.Model<LiveTickerItemDoc>) ?? mongoose.model<LiveTickerItemDoc>("LiveTickerItem", tickerSchema);
