import mongoose from "mongoose";
import type { ArticleDoc, ContentBlock } from "./article";
import type { Localized } from "./category";

export interface ArticleRevisionDoc {
  _id: mongoose.Types.ObjectId;
  article: mongoose.Types.ObjectId;
  editedBy?: mongoose.Types.ObjectId | null;
  version: number;
  title: Localized;
  excerpt: Localized;
  content: ContentBlock[];
  category: mongoose.Types.ObjectId;
  subcategory?: mongoose.Types.ObjectId | null;
  tags: mongoose.Types.ObjectId[];
  type: string;
  status: string;
  note?: string;
  createdAt: Date;
}

const revisionSchema = new mongoose.Schema<ArticleRevisionDoc>(
  {
    article: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true, index: true },
    editedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    version: { type: Number, required: true },
    title: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, required: true },
    excerpt: { type: { en: { type: String, default: "" }, km: { type: String, default: "" } }, default: { en: "", km: "" } },
    content: { type: mongoose.Schema.Types.Mixed, default: [] },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    subcategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null },
    tags: { type: [mongoose.Schema.Types.ObjectId], ref: "Tag", default: [] },
    type: { type: String, default: "news" },
    status: { type: String, default: "draft" },
    note: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

revisionSchema.index({ article: 1, version: -1 });

export const ArticleRevision = (mongoose.models["ArticleRevision"] as mongoose.Model<ArticleRevisionDoc>) ?? mongoose.model<ArticleRevisionDoc>("ArticleRevision", revisionSchema);
