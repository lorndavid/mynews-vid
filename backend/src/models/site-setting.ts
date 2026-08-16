import mongoose from "mongoose";

export interface SiteSettingDoc {
  _id: mongoose.Types.ObjectId;
  key: string;
  value: unknown;
  group: string;
  updatedBy?: mongoose.Types.ObjectId | null;
  updatedAt: Date;
}

const settingSchema = new mongoose.Schema<SiteSettingDoc>(
  {
    key: { type: String, required: true, unique: true },
    value: { type: mongoose.Schema.Types.Mixed, default: null },
    group: { type: String, default: "general", index: true },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: { createdAt: false, updatedAt: true } },
);

export const SiteSetting = (mongoose.models["SiteSetting"] as mongoose.Model<SiteSettingDoc>) ?? mongoose.model<SiteSettingDoc>("SiteSetting", settingSchema);

/** Default site settings (seeded; safe to call any time). */
export const DEFAULT_SETTINGS: Record<string, { value: unknown; group: string }> = {
  "site.name": { value: { en: "Sovann News", km: "សូវ៉ាន់ ព័ត៌មាន" }, group: "general" },
  "site.description": { value: { en: "Cambodia's daily news magazine", km: "ទស្សនាវដ្ដីព័ត៌មានប្រចាំថ្ងៃរបស់កម្ពុជា" }, group: "general" },
  "site.tagline": { value: { en: "News that matters in Cambodia", km: "ព័ត៌មានសំខាន់ៗនៅកម្ពុជា" }, group: "general" },
  "site.logoText": { value: "SOVANN", group: "brand" },
  "site.timezone": { value: "Asia/Phnom_Penh", group: "localization" },
  "site.defaultLocale": { value: "km", group: "localization" },
  "social.facebook": { value: "", group: "social" },
  "social.telegram": { value: "", group: "social" },
  "social.youtube": { value: "", group: "social" },
  "social.instagram": { value: "", group: "social" },
  "social.tiktok": { value: "", group: "social" },
  "social.x": { value: "", group: "social" },
  "contact.email": { value: "hello@sovann.news", group: "contact" },
  "newsletter.enabled": { value: true, group: "newsletter" },
  "comments.enabled": { value: true, group: "features" },
  "bookmarks.enabled": { value: true, group: "features" },
  "video.enabled": { value: true, group: "features" },
  "ads.enabled": { value: true, group: "features" },
  "darkMode.enabled": { value: true, group: "features" },
};
