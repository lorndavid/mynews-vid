import mongoose from "mongoose";

export interface RedirectDoc {
  _id: mongoose.Types.ObjectId;
  from: string;
  to: string;
  type: number; // 301
  createdAt: Date;
}

const redirectSchema = new mongoose.Schema<RedirectDoc>(
  {
    from: { type: String, required: true, unique: true },
    to: { type: String, required: true },
    type: { type: Number, default: 301 },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export const Redirect = (mongoose.models["Redirect"] as mongoose.Model<RedirectDoc>) ?? mongoose.model<RedirectDoc>("Redirect", redirectSchema);
