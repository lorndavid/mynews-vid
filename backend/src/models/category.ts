import mongoose from "mongoose";

export interface Localized {
  en: string;
  km: string;
}

export interface CategoryDoc {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: Localized;
  description: Localized;
  parent?: mongoose.Types.ObjectId | null;
  order: number;
  layout?: "lead-list" | "grid-3" | "split" | "compact-grid" | "headline-grid" | "rail" | "main-list";
  icon?: string;
  imageId?: mongoose.Types.ObjectId;
  status: "active" | "inactive";
  seo?: { title?: Localized; description?: Localized };
  deletedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const localized = { en: { type: String, default: "" }, km: { type: String, default: "" } };

const categorySchema = new mongoose.Schema<CategoryDoc>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: localized, required: true },
    description: { type: localized, default: { en: "", km: "" } },
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null, index: true },
    order: { type: Number, default: 0 },
    layout: { type: String, enum: ["lead-list", "grid-3", "split", "compact-grid", "headline-grid", "rail", "main-list"] },
    icon: { type: String },
    imageId: { type: mongoose.Schema.Types.ObjectId, ref: "Media" },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    seo: {
      title: { type: localized },
      description: { type: localized },
    },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

categorySchema.index({ slug: 1, deletedAt: 1 });

export const Category = (mongoose.models["Category"] as mongoose.Model<CategoryDoc>) ?? mongoose.model<CategoryDoc>("Category", categorySchema);
