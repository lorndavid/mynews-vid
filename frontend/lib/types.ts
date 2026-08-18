/**
 * Domain types — the future API contract.
 *
 * Every entity is intentionally language-agnostic: text fields are
 * `Localized` ({ en, km }) so a single record serves both editions.
 * When a real backend (REST / GraphQL / PostgreSQL / CMS) arrives,
 * these shapes map 1:1 to its payloads.
 */

export type Locale = "km" | "en";

/** A string available in both editions. */
export interface Localized {
  en: string;
  km: string;
}

export type AspectRatio = "16:9" | "4:3" | "1:1";

export interface ArticleImage {
  /** Resolved source URL. Mock data uses seeded picsum URLs. */
  src: string;
  /** Stable seed so the same image is requested at any size. */
  seed: string;
  alt: Localized;
  caption?: Localized;
  credit?: Localized;
  width: number;
  height: number;
  aspectRatio: AspectRatio;
}

export interface Category {
  slug: string;
  name: Localized;
  description: Localized;
  /** Slug of the parent category when this is a subcategory. */
  parent?: string;
  order: number;
  /** Suggested editorial layout for the category landing page. */
  layout?: "lead-list" | "grid-3" | "split" | "compact-grid" | "headline-grid" | "rail" | "main-list";
}

export interface AuthorSocial {
  facebook?: string;
  telegram?: string;
  x?: string;
  email?: string;
}

export interface Author {
  slug: string;
  /** Latin name. */
  name: string;
  /** Khmer script name. */
  nameKhmer: string;
  role: Localized;
  bio: Localized;
  /** Seed used for the initials avatar. */
  avatarSeed: string;
  social?: AuthorSocial;
  joinedAt: string; // ISO date
  /** Published article count (backend provides it; mock computes on demand). */
  articleCount?: number;
}

export interface Tag {
  slug: string;
  name: Localized;
}

export type ArticleType = "news" | "opinion" | "sponsored" | "video" | "photo";

export type ContentBlock =
  | { type: "paragraph"; text: Localized }
  | { type: "heading"; text: Localized }
  | { type: "quote"; text: Localized; attribution?: Localized }
  | { type: "image"; image: ArticleImage; align?: "full" | "left" | "right" }
  | { type: "list"; items: Localized[] };

export interface Article {
  id: string;
  slug: string;
  title: Localized;
  excerpt: Localized;
  content: ContentBlock[];
  /** Category slug (may be a subcategory slug). */
  category: string;
  /** Author slug. */
  author: string;
  featuredImage: ArticleImage;
  /** ISO datetime (Asia/Phnom_Penh). */
  publishedAt: string;
  updatedAt?: string;
  readingTime: number; // minutes
  tags: string[];
  views: number;
  type: ArticleType;
  isFeatured?: boolean;
  isEditorsPick?: boolean;
  isBreaking?: boolean;
  /** Video stories only. */
  videoDuration?: string;
  /** Photo stories only. */
  photoCount?: number;
  /** Sponsor slug for type === "sponsored". */
  sponsoredBy?: string;
}

export interface BreakingItem {
  id: string;
  headline: Localized;
  articleSlug: string;
  startedAt: string; // ISO
}

export interface Sponsor {
  slug: string;
  name: string;
  nameKhmer?: string;
  tagline: Localized;
  website?: string;
  logoSeed: string;
}

export type AdSlot =
  | "top-banner"
  | "leaderboard"
  | "in-content"
  | "sidebar"
  | "native"
  | "mobile-banner";

export interface AdUnit {
  id: string;
  slot: AdSlot;
  /** Sponsor slug. */
  sponsor: string;
  /** Label shown above the ad ("Advertisement" / "ពាណិជ្ជកម្ម"). */
  label: Localized;
  targetUrl?: string;
  openInNewTab?: boolean;
  image?: ArticleImage | null;
  /** Responsive banner images — desktop takes priority on wide screens. */
  desktopImage?: ArticleImage | null;
  mobileImage?: ArticleImage | null;
}

export type SortOption = "relevance" | "newest";
export type TimeframeOption = "all" | "day" | "week" | "month";

export interface SearchFilters {
  q: string;
  category?: string;
  sort?: SortOption;
  timeframe?: TimeframeOption;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
