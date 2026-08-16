import mongoose from "mongoose";

export interface SearchQueryDoc {
  _id: mongoose.Types.ObjectId;
  q: string;
  day: string; // YYYY-MM-DD
  createdAt: Date;
}

const searchQuerySchema = new mongoose.Schema<SearchQueryDoc>(
  {
    q: { type: String, required: true },
    day: { type: String, required: true, index: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

searchQuerySchema.index({ q: 1, day: 1 });

export const SearchQuery = (mongoose.models["SearchQuery"] as mongoose.Model<SearchQueryDoc>) ?? mongoose.model<SearchQueryDoc>("SearchQuery", searchQuerySchema);
