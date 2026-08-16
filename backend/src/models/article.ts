import mongoose from "mongoose";
import type { Localized } from "./category";

export type ArticleType = "news" | "opinion" | "sponsored" | "video" | "photo" | "feature";
export type ArticleStatus = "draft" | "in_review" | "approved" | "scheduled" | "published" | "rejected" | "archived";

export type ContentBlock =
  | { type: "paragraph"; text: Localized }
  | { type: "heading"; text: Localized }
  | { type: "quote"; text: Localized; attribution?: Localized }
  | { type: "list"; items: Localized[] }
  | { type: "image"; image: { mediaId?: string; src: string; alt: Localized; caption?: Localized; credit?: Localized; width: number; height: number; aspectRatio: string } }
  | { type: "embed"; url: string; provider?: string }
  | { type: "divider" }
  | { type: "callout"; text: Localized };

export interface ArticleDoc {
  _id: mongoose.Types.ObjectId;
  title: Localized;
  slug: string;
  subtitle?: Localized;
  excerpt: Localized;
  content: ContentBlock[];
  category: mongoose.Types.ObjectId;
  subcategory?: mongoose.Types.ObjectId | null;
  author?: mongoose.Types.ObjectId | null;
  tags: mongoose.Types.ObjectId[];
  featuredImage?: mongoose.Types.ObjectId | null;
  gallery: mongoose.Types.ObjectId[];
  video?: { url?: string; duration?: string; thumbnailId?: mongoose.Types.ObjectId };
  type: ArticleType;
  status: ArticleStatus;
  publishedAt?: Date | null;
  scheduledAt?: Date | null;
  seo?: { title?: Localized; description?: Localized; canonical?: string; robots?: string };
  social?: { title?: Localized; description?: Localized; imageId?: mongoose.Types.ObjectId };
  stats: { views: number; likes: number; shares: number; trendingScore: number };
  flags: { featured: boolean; editorsPick: boolean; breaking: boolean; trending: boolean };
  sponsoredBy?: mongoose.Types.ObjectId | null;
  readingTime: number;
  slugHistory: { slug: string; changedAt: Date }[];
  createdBy?: mongoose.Types.ObjectId | null;
  updatedBy?: mongoose.Types.ObjectId | null;
  reviewNote?: string | null;
  deletedAt?: Date | null;
  deletedBy?: mongoose.Types.ObjectId | null;
  createdAt: Date;
  updatedAt: Date;
}

const localized = { en: { type: String, default: "" }, km: { type: String, default: "" } };

const contentBlockSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["paragraph", "heading", "quote", "list", "image", "embed", "divider", "callout"], required: true },
    text: { type: localized },
    attribution: { type: localized },
    items: { type: [localized], default: undefined },
    image: {
      mediaId: { type: String },
      src: { type: String },
      alt: { type: localized },
      caption: { type: localized },
      credit: { type: localized },
      width: { type: Number },
      height: { type: Number },
      aspectRatio: { type: String },
    },
    url: { type: String },
    provider: { type: String },
  },
  { _id: false },
);

const articleSchema = new mongoose.Schema<ArticleDoc>(
  {
    title: { type: localized, required: true },
    slug: { type: String, required: true, unique: true },
    subtitle: { type: localized },
    excerpt: { type: localized, default: { en: "", km: "" } },
    content: { type: [contentBlockSchema], default: [] },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    subcategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category", default: null, index: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "Author", default: null, index: true },
    tags: { type: [mongoose.Schema.Types.ObjectId], ref: "Tag", default: [], index: true },
    featuredImage: { type: mongoose.Schema.Types.ObjectId, ref: "Media", default: null },
    gallery: { type: [mongoose.Schema.Types.ObjectId], ref: "Media", default: [] },
    video: {
      url: { type: String },
      duration: { type: String },
      thumbnailId: { type: mongoose.Schema.Types.ObjectId, ref: "Media" },
    },
    type: { type: String, enum: ["news", "opinion", "sponsored", "video", "photo", "feature"], default: "news" },
    status: { type: String, enum: ["draft", "in_review", "approved", "scheduled", "published", "rejected", "archived"], default: "draft", index: true },
    publishedAt: { type: Date, default: null, index: true },
    scheduledAt: { type: Date, default: null, index: true },
    seo: {
      title: { type: localized },
      description: { type: localized },
      canonical: { type: String },
      robots: { type: String, default: "index,follow" },
    },
    social: {
      title: { type: localized },
      description: { type: localized },
      imageId: { type: mongoose.Schema.Types.ObjectId, ref: "Media" },
    },
    stats: {
      views: { type: Number, default: 0, index: true },
      likes: { type: Number, default: 0 },
      shares: { type: Number, default: 0 },
      trendingScore: { type: Number, default: 0, index: true },
    },
    flags: {
      featured: { type: Boolean, default: false },
      editorsPick: { type: Boolean, default: false },
      breaking: { type: Boolean, default: false },
      trending: { type: Boolean, default: false },
    },
    sponsoredBy: { type: mongoose.Schema.Types.ObjectId, ref: "Sponsor", default: null },
    readingTime: { type: Number, default: 1 },
    slugHistory: {
      type: [{ slug: { type: String }, changedAt: { type: Date, default: Date.now } }],
      default: [],
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    reviewNote: { type: String, default: null },
    deletedAt: { type: Date, default: null, index: true },
    deletedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true },
);

// Compound indexes for the most common public queries.
articleSchema.index({ status: 1, publishedAt: -1 });
articleSchema.index({ category: 1, status: 1, publishedAt: -1 });
articleSchema.index({ tags: 1, status: 1 });
articleSchema.index({ author: 1, status: 1, publishedAt: -1 });
articleSchema.index({ "flags.featured": 1, status: 1, publishedAt: -1 });
articleSchema.index({ "flags.editorsPick": 1, status: 1, publishedAt: -1 });
articleSchema.index({ type: 1, status: 1, publishedAt: -1 });

// Bilingual text index for search (Khmer + English).
articleSchema.index(
  { "title.en": "text", "title.km": "text", "excerpt.en": "text", "excerpt.km": "text", "subtitle.en": "text", "subtitle.km": "text" },
  { name: "text_search", default_language: "none" },
);

export const Article = (mongoose.models["Article"] as mongoose.Model<ArticleDoc>) ?? mongoose.model<ArticleDoc>("Article", articleSchema);
