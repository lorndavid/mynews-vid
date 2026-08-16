import mongoose from "mongoose";
import type { Localized } from "./category";

export interface AuthorDoc {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: string;
  nameKhmer: string;
  role: Localized;
  bio: Localized;
  avatarSeed?: string;
  avatarId?: mongoose.Types.ObjectId;
  email?: string;
  social?: { facebook?: string; telegram?: string; x?: string };
  status: "active" | "inactive";
  joinedAt: Date;
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const authorSchema = new mongoose.Schema<AuthorDoc>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    nameKhmer: { type: String, default: "" },
    role: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    bio: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    avatarSeed: { type: String },
    avatarId: { type: mongoose.Schema.Types.ObjectId, ref: "Media" },
    email: { type: String },
    social: {
      facebook: { type: String },
      telegram: { type: String },
      x: { type: String },
    },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    joinedAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

authorSchema.index({ slug: 1, deletedAt: 1 });

export const Author = (mongoose.models["Author"] as mongoose.Model<AuthorDoc>) ?? mongoose.model<AuthorDoc>("Author", authorSchema);
