import mongoose from "mongoose";
import type { Localized } from "./category";

export interface SponsorDoc {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: string;
  nameKhmer?: string;
  tagline: Localized;
  website?: string;
  logoId?: mongoose.Types.ObjectId | null;
  status: "active" | "inactive";
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const sponsorSchema = new mongoose.Schema<SponsorDoc>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    nameKhmer: { type: String },
    tagline: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    website: { type: String },
    logoId: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export const Sponsor = (mongoose.models["Sponsor"] as mongoose.Model<SponsorDoc>) ?? mongoose.model<SponsorDoc>("Sponsor", sponsorSchema);
