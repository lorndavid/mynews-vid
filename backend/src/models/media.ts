import mongoose from "mongoose";
import type { Localized } from "./category";

export interface MediaVariant {
  objectKey: string;
  url: string;
  width: number;
  height: number;
  size: number;
}

export interface MediaDoc {
  _id: mongoose.Types.ObjectId;
  alt: Localized;
  caption: Localized;
  credit: Localized;
  mimeType: string;
  size: number;
  width: number;
  height: number;
  aspectRatio: "16:9" | "4:3" | "1:1";
  bucket: string;
  objectKey: string;
  url: string;
  variants: { original?: MediaVariant; large?: MediaVariant; medium?: MediaVariant; thumbnail?: MediaVariant };
  seed: string;
  createdBy?: mongoose.Types.ObjectId;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const variantSchema = new mongoose.Schema<MediaVariant>(
  { objectKey: String, url: String, width: Number, height: Number, size: Number },
  { _id: false },
);

const mediaSchema = new mongoose.Schema<MediaDoc>(
  {
    alt: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    caption: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    credit: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    mimeType: { type: String, required: true },
    size: { type: Number, default: 0 },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    aspectRatio: { type: String, enum: ["16:9", "4:3", "1:1"], default: "16:9" },
    bucket: { type: String, required: true },
    objectKey: { type: String, required: true },
    url: { type: String, required: true },
    variants: { type: variantSchema, default: {} },
    seed: { type: String, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

mediaSchema.index({ objectKey: 1, deletedAt: 1 });
mediaSchema.index({ mimeType: 1 });

export const Media = (mongoose.models["Media"] as mongoose.Model<MediaDoc>) ?? mongoose.model<MediaDoc>("Media", mediaSchema);
