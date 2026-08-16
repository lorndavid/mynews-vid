import mongoose from "mongoose";

export type CommentStatus = "pending" | "approved" | "rejected" | "spam" | "deleted";

export interface CommentDoc {
  _id: mongoose.Types.ObjectId;
  article: mongoose.Types.ObjectId;
  authorName: string;
  authorEmail: string;
  content: string;
  status: CommentStatus;
  reported: boolean;
  reportReason?: string;
  moderatedBy?: mongoose.Types.ObjectId | null;
  moderatedAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const commentSchema = new mongoose.Schema<CommentDoc>(
  {
    article: { type: mongoose.Schema.Types.ObjectId, ref: "Article", required: true, index: true },
    authorName: { type: String, required: true, trim: true, maxlength: 80 },
    authorEmail: { type: String, required: true, trim: true, lowercase: true },
    content: { type: String, required: true, trim: true, maxlength: 4000 },
    status: { type: String, enum: ["pending", "approved", "rejected", "spam", "deleted"], default: "pending", index: true },
    reported: { type: Boolean, default: false },
    reportReason: { type: String },
    moderatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    moderatedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

commentSchema.index({ article: 1, status: 1, createdAt: -1 });
commentSchema.index({ status: 1, createdAt: -1 });

export const Comment = (mongoose.models["Comment"] as mongoose.Model<CommentDoc>) ?? mongoose.model<CommentDoc>("Comment", commentSchema);
