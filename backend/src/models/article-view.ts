import mongoose from "mongoose";

export interface ArticleViewDoc {
  _id: mongoose.Types.ObjectId;
  article: mongoose.Types.ObjectId;
  day: string; // YYYY-MM-DD in site timezone
  count: number;
  uniqueClients: number;
  createdAt: Date;
  updatedAt: Date;
}

const articleViewSchema = new mongoose.Schema<ArticleViewDoc>(
  {
    article: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true },
    day: { type: String, required: true },
    count: { type: Number, default: 0 },
    uniqueClients: { type: Number, default: 0 },
  },
  { timestamps: true },
);

articleViewSchema.index({ article: 1, day: 1 }, { unique: true });
articleViewSchema.index({ day: 1 });

export const ArticleView = (mongoose.models["ArticleView"] as mongoose.Model<ArticleViewDoc>) ?? mongoose.model<ArticleViewDoc>("ArticleView", articleViewSchema);
