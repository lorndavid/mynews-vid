import mongoose from "mongoose";

export interface NewsletterSubscriberDoc {
  _id: mongoose.Types.ObjectId;
  email: string;
  status: "subscribed" | "unsubscribed";
  unsubscribeToken: string;
  createdAt: Date;
  updatedAt: Date;
}

const subscriberSchema = new mongoose.Schema<NewsletterSubscriberDoc>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    status: { type: String, enum: ["subscribed", "unsubscribed"], default: "subscribed" },
    unsubscribeToken: { type: String, required: true, index: true },
  },
  { timestamps: true },
);

export const NewsletterSubscriber = (mongoose.models["NewsletterSubscriber"] as mongoose.Model<NewsletterSubscriberDoc>) ?? mongoose.model<NewsletterSubscriberDoc>("NewsletterSubscriber", subscriberSchema);
