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

  /* ── Dynamic branding / theme / language / ticker (admin-controlled) ── */
  "branding.logo": { value: null, group: "branding" },
  "branding.darkLogo": { value: null, group: "branding" },
  "branding.favicon": { value: null, group: "branding" },
  "theme.preset": { value: "editorial", group: "theme" },
  "theme.primaryColor": { value: "#a8441d", group: "theme" },
  "theme.secondaryColor": { value: "#a8441d", group: "theme" },
  "theme.backgroundColor": { value: "#faf8f4", group: "theme" },
  "theme.surfaceColor": { value: "#ffffff", group: "theme" },
  "theme.textColor": { value: "#1d1a16", group: "theme" },
  "theme.mutedColor": { value: "#78715f", group: "theme" },
  "theme.borderColor": { value: "#e8e3d9", group: "theme" },
  "language.defaultLanguage": { value: "km", group: "language" },
  "language.supportedLanguages": { value: ["km", "en"], group: "language" },
  "language.showLanguageSwitcher": { value: true, group: "language" },
  "ticker.enabled": { value: false, group: "ticker" },
  "ticker.speed": { value: 40, group: "ticker" },
  "ticker.direction": { value: "left", group: "ticker" },
  "ticker.pauseOnHover": { value: true, group: "ticker" },
  "ticker.pauseOnFocus": { value: true, group: "ticker" },
  "ticker.label": { value: { en: "LIVE", km: "ផ្សាយផ្ទាល់" }, group: "ticker" },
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
