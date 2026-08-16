/**
 * Site-wide configuration. All branding and URL facts live here so pages
 * never hardcode the publication's identity.
 *
 * NEXT_PUBLIC_SITE_URL should be set to the production origin when deployed.
 */

export const site = {
  name: "Sovann",
  nameKhmer: "សូវ៉ាន់",
  tagline: { en: "Cambodia's daily news", km: "ព័ត៌មានកម្ពុជា ប្រចាំថ្ងៃ" },
  description: {
    en: "Sovann is a modern Cambodian news magazine covering Cambodia, business, technology, sports, entertainment and lifestyle.",
    km: "សូវ៉ាន់ ជាទស្សនាវដ្តីព័ត៌មានកម្ពុជាទំនើប គ្របដណ្តប់កម្ពុជា ធុរកិច្ច បច្ចេកវិទ្យា កីឡា កម្សាន្ត និងជីវិតប្រចាំថ្ងៃ។",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sovann.example",
  locale: "km", // default edition
  social: {
    facebook: "https://facebook.com/",
    telegram: "https://t.me/",
    youtube: "https://youtube.com/",
    instagram: "https://instagram.com/",
    x: "https://x.com/",
  },
} as const;

/** Origin used for canonical URLs & OG tags. */
export const SITE_URL = site.url.replace(/\/$/, "");
