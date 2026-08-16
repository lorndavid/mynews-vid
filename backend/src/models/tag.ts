import mongoose from "mongoose";
import type { Localized } from "./category";

export interface TagDoc {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: Localized;
  description?: Localized;
  usageCount: number;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const tagSchema = new mongoose.Schema<TagDoc>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, required: true },
    description: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    usageCount: { type: Number, default: 0, index: true },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

tagSchema.index({ slug: 1, deletedAt: 1 });

export const Tag = (mongoose.models["Tag"] as mongoose.Model<TagDoc>) ?? mongoose.model<TagDoc>("Tag", tagSchema);
