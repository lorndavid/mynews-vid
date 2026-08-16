import type { AdUnit, Localized, Sponsor } from "../types";
import { registeredSponsor } from "./registry";

const L = (en: string, km: string): Localized => ({ en, km });

/**
 * Fictional sponsors for mock advertising. In production these map to
 * real advertiser accounts / an ad network — the components never
 * hardcode external ad scripts.
 */
export const sponsors: Sponsor[] = [
  {
    slug: "mekong-trust-bank",
    name: "Mekong Trust Bank",
    nameKhmer: "ធនាគារ មេគង្គ ទ្រីស្ត",
    tagline: L(
      "Digital banking for every Cambodian",
      "សេវាធនាគារឌីជីថលសម្រាប់គ្រប់កម្ពុជា",
    ),
    website: "https://example.com/mekong-trust-bank",
    logoSeed: "mekong-trust-logo",
  },
  {
    slug: "khmer-sky-airways",
    name: "Khmer Sky Airways",
    nameKhmer: "អាកាសចរណ៍ ខ្មែរ ស្កាយ",
    tagline: L(
      "Fly Cambodia, connect the world",
      "ហោះហើរកម្ពុជា ភ្ជាប់ពិភពលោក",
    ),
    website: "https://example.com/khmer-sky",
    logoSeed: "khmer-sky-logo",
  },
  {
    slug: "tonle-coffee",
    name: "Tonle Coffee Co.",
    nameKhmer: "កាហ្វេ ទន្លេសាប",
    tagline: L(
      "Brewed from the heart of Cambodia",
      "ឆុងចេញពីបេះដូងនៃកម្ពុជា",
    ),
    website: "https://example.com/tonle-coffee",
    logoSeed: "tonle-coffee-logo",
  },
];

export const sponsorBySlug = new Map(sponsors.map((s) => [s.slug, s]));

export function getSponsor(slug: string): Sponsor | undefined {
  return registeredSponsor(slug) ?? sponsorBySlug.get(slug);
}

export const adUnits: AdUnit[] = [
  {
    id: "ad-top-banner",
    slot: "top-banner",
    sponsor: "mekong-trust-bank",
    label: L("Advertisement", "ពាណិជ្ជកម្ម"),
  },
  {
    id: "ad-leaderboard",
    slot: "leaderboard",
    sponsor: "tonle-coffee",
    label: L("Advertisement", "ពាណិជ្ជកម្ម"),
  },
  {
    id: "ad-in-content",
    slot: "in-content",
    sponsor: "khmer-sky-airways",
    label: L("Advertisement", "ពាណិជ្ជកម្ម"),
  },
  {
    id: "ad-sidebar",
    slot: "sidebar",
    sponsor: "mekong-trust-bank",
    label: L("Advertisement", "ពាណិជ្ជកម្ម"),
  },
  {
    id: "ad-mobile",
    slot: "mobile-banner",
    sponsor: "tonle-coffee",
    label: L("Advertisement", "ពាណិជ្ជកម្ម"),
  },
];

export const adBySlot = new Map(adUnits.map((a) => [a.slot, a]));
