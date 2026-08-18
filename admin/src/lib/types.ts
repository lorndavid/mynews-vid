export type Localized = { en: string; km: string };

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  status: "active" | "inactive";
  avatarSeed?: string;
  lastLoginAt: string | null;
  createdAt: string;
  preferences?: { language: "km" | "en" };
}

export interface Article {
  id: string;
  slug: string;
  title: Localized;
  subtitle?: Localized;
  excerpt: Localized;
  content: ContentBlock[];
  category: string;
  subcategory?: string;
  author: string;
  featuredImage: ArticleImage | null;
  gallery: ArticleImage[];
  video?: { url?: string; duration?: string; thumbnail?: ArticleImage | null };
  publishedAt: string | null;
  updatedAt: string;
  readingTime: number;
  tags: string[];
  views: number;
  type: "news" | "opinion" | "sponsored" | "video" | "photo" | "feature";
  isFeatured?: boolean;
  isEditorsPick?: boolean;
  isBreaking?: boolean;
  videoDuration?: string;
  photoCount?: number;
  sponsoredBy?: string | null;
  seo?: { title?: Localized; description?: Localized; canonical?: string; robots?: string };
  status: string;
  scheduledAt?: string | null;
}

export type ContentBlock =
  | { type: "paragraph"; text: Localized }
  | { type: "heading"; text: Localized }
  | { type: "quote"; text: Localized; attribution?: Localized }
  | { type: "list"; items: Localized[] }
  | { type: "image"; image: { src: string; alt: Localized; caption?: Localized; credit?: Localized; width: number; height: number; aspectRatio: string } }
  | { type: "embed"; url: string; provider?: string }
  | { type: "divider" }
  | { type: "callout"; text: Localized };

export interface ArticleImage {
  src: string;
  seed: string;
  alt: Localized;
  caption?: Localized;
  credit?: Localized;
  width: number;
  height: number;
  aspectRatio: string;
}

export interface Category {
  id?: string;
  slug: string;
  name: Localized;
  description: Localized;
  parent?: string | null;
  order: number;
  layout?: string;
  status?: string;
}

export interface Author {
  id?: string;
  slug: string;
  name: string;
  nameKhmer: string;
  role: Localized;
  bio: Localized;
  avatarSeed?: string;
  social?: { facebook?: string; telegram?: string; x?: string };
  joinedAt: string;
  articleCount?: number;
  status?: string;
}

export interface Tag {
  id?: string;
  slug: string;
  name: Localized;
  usageCount?: number;
}

export interface MediaItem {
  id: string;
  alt: Localized;
  caption: Localized;
  credit: Localized;
  mimeType: string;
  size: number;
  width: number;
  height: number;
  aspectRatio: string;
  url: string;
  objectKey: string;
  variants: Record<string, { url: string; width: number; height: number }>;
  createdAt: string;
}

export interface Comment {
  id: string;
  authorName: string;
  authorEmail: string;
  content: string;
  status: string;
  reported: boolean;
  reportReason?: string;
  article?: { id: string; slug: string; title?: Localized } | null;
  createdAt: string;
}

export interface Ad {
  id: string;
  name: string;
  sponsor: string;
  placement: string;
  targetUrl?: string;
  startAt: string | null;
  endAt: string | null;
  priority: number;
  status: string;
  label: Localized;
  stats: { impressions: number; clicks: number };
}

export interface BreakingItem {
  id: string;
  headline: Localized;
  priority: number;
  status: string;
  startsAt: string | null;
  endsAt: string | null;
  article?: { id: string; slug: string; title?: Localized } | null;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: string;
  title: Localized;
  message: Localized;
  resource?: string;
  resourceId?: string;
  read: boolean;
  createdAt: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
