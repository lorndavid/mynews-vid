import { env } from "../config/env";
import type { ArticleDoc, ContentBlock } from "../models/article";
import type { AuthorDoc } from "../models/author";
import type { CategoryDoc, Localized } from "../models/category";
import type { MediaDoc } from "../models/media";
import type { TagDoc } from "../models/tag";
import type { SponsorDoc } from "../models/sponsor";
import type { AdvertisementDoc } from "../models/advertisement";
import type { BreakingNewsDoc } from "../models/breaking-news";

/* ── Public DTO shapes (the API contract — camelCase, Localized text) ── */

export interface ArticleImageDTO {
  src: string;
  seed: string;
  alt: Localized;
  caption?: Localized;
  credit?: Localized;
  width: number;
  height: number;
  aspectRatio: string;
}

export interface ArticleDTO {
  id: string;
  slug: string;
  title: Localized;
  subtitle?: Localized;
  excerpt: Localized;
  content: ContentBlock[];
  category: string;
  subcategory?: string;
  author: string;
  featuredImage: ArticleImageDTO | null;
  gallery: ArticleImageDTO[];
  video?: { url?: string; duration?: string; thumbnail?: ArticleImageDTO | null };
  publishedAt: string | null;
  updatedAt: string;
  readingTime: number;
  tags: string[];
  views: number;
  type: string;
  isFeatured?: boolean;
  isEditorsPick?: boolean;
  isBreaking?: boolean;
  videoDuration?: string;
  photoCount?: number;
  sponsoredBy?: string | null;
  seo?: { title?: Localized; description?: Localized; canonical?: string; robots?: string };
  /** Admin-only fields — stripped by toPublicArticleDTO. */
  status?: string;
  scheduledAt?: string | null;
  reviewNote?: string | null;
}

export interface CategoryDTO {
  slug: string;
  name: Localized;
  description: Localized;
  parent?: string | null;
  order: number;
  layout?: string;
}

export interface AuthorDTO {
  slug: string;
  name: string;
  nameKhmer: string;
  role: Localized;
  bio: Localized;
  avatarSeed?: string;
  social?: { facebook?: string; telegram?: string; x?: string };
  joinedAt: string;
  articleCount?: number;
}

export interface TagDTO {
  slug: string;
  name: Localized;
  usageCount?: number;
}

export interface SponsorDTO {
  slug: string;
  name: string;
  nameKhmer?: string;
  tagline: Localized;
  website?: string;
  logoSeed?: string;
}

export interface AdUnitDTO {
  id: string;
  slot: string;
  sponsor: string;
  label: Localized;
  targetUrl?: string;
  openInNewTab?: boolean;
  image?: ArticleImageDTO | null;
  /** Responsive banner images — desktop takes priority on wide screens. */
  desktopImage?: ArticleImageDTO | null;
  mobileImage?: ArticleImageDTO | null;
}

export interface BreakingItemDTO {
  id: string;
  headline: Localized;
  articleSlug?: string;
  startedAt: string;
}

type PopulatedArticle = ArticleDoc & {
  category?: (CategoryDoc & { _id: unknown }) | null;
  subcategory?: (CategoryDoc & { _id: unknown }) | null;
  author?: (AuthorDoc & { _id: unknown }) | null;
  tags?: (TagDoc & { _id: unknown })[];
  featuredImage?: (MediaDoc & { _id: unknown }) | null;
  gallery?: (MediaDoc & { _id: unknown })[];
  sponsoredBy?: (SponsorDoc & { _id: unknown }) | null;
};

/* ── Mappers ── */

export function mediaToImage(media?: (MediaDoc & { _id: unknown }) | null): ArticleImageDTO | null {
  if (!media) return null;
  const variant = media.variants?.medium ?? media.variants?.large ?? media.variants?.original;
  const src = variant?.url ?? media.url;
  return {
    src,
    seed: media.seed || media.objectKey,
    alt: media.alt ?? { en: "", km: "" },
    caption: media.caption ?? { en: "", km: "" },
    credit: media.credit ?? { en: "", km: "" },
    width: media.width || 1200,
    height: media.height || 675,
    aspectRatio: media.aspectRatio ?? "16:9",
  };
}

export function toArticleDTO(article: PopulatedArticle): ArticleDTO {
  const category = article.category as CategoryDoc | null | undefined;
  const subcategory = article.subcategory as CategoryDoc | null | undefined;
  const author = article.author as AuthorDoc | null | undefined;
  const featured = article.featuredImage as MediaDoc | null | undefined;
  const gallery = (article.gallery ?? []) as MediaDoc[];
  const sponsored = article.sponsoredBy as SponsorDoc | null | undefined;

  const images = gallery.map(mediaToImage).filter((i): i is ArticleImageDTO => i !== null);

  return {
    id: String(article._id),
    slug: article.slug,
    title: article.title,
    subtitle: article.subtitle ?? { en: "", km: "" },
    excerpt: article.excerpt ?? { en: "", km: "" },
    content: article.content ?? [],
    category: category?.slug ?? "",
    subcategory: subcategory?.slug ?? undefined,
    author: author?.slug ?? "",
    featuredImage: mediaToImage(featured),
    gallery: images,
    video: article.video
      ? {
          url: article.video.url,
          duration: article.video.duration,
          thumbnail: mediaToImage(article.video.thumbnailId as unknown as MediaDoc | null | undefined),
        }
      : undefined,
    publishedAt: article.publishedAt ? article.publishedAt.toISOString() : null,
    updatedAt: (article.updatedAt ?? article.createdAt).toISOString(),
    readingTime: article.readingTime || 1,
    tags: (article.tags ?? []).map((t) => (t as unknown as TagDoc).slug),
    views: article.stats?.views ?? 0,
    type: article.type,
    isFeatured: article.flags?.featured ?? false,
    isEditorsPick: article.flags?.editorsPick ?? false,
    isBreaking: article.flags?.breaking ?? false,
    videoDuration: article.video?.duration,
    photoCount: article.gallery?.length > 0 ? article.gallery.length : undefined,
    sponsoredBy: sponsored?.slug ?? null,
    seo: article.seo,
    status: article.status,
    scheduledAt: article.scheduledAt ? article.scheduledAt.toISOString() : null,
    reviewNote: article.reviewNote,
  };
}

/** Strip admin-only fields for public responses. */
export function toPublicArticleDTO(dto: ArticleDTO): Omit<ArticleDTO, "status" | "scheduledAt" | "reviewNote"> {
  const { status: _status, scheduledAt: _scheduledAt, reviewNote: _reviewNote, ...rest } = dto;
  return rest;
}

export function toCategoryDTO(category: CategoryDoc & { parent?: (CategoryDoc & { _id: unknown }) | null }): CategoryDTO {
  const parent = category.parent as (CategoryDoc & { _id: unknown }) | null | undefined;
  return {
    slug: category.slug,
    name: category.name,
    description: category.description ?? { en: "", km: "" },
    // `parent` is exposed as the parent category's **slug** (the contract the
    // frontend and admin use), resolving it when the query populated the ref.
    parent: parent ? ((parent as { slug?: string }).slug ?? String(parent._id)) : null,
    order: category.order ?? 0,
    layout: category.layout,
  };
}

export function toAuthorDTO(author: AuthorDoc, articleCount?: number): AuthorDTO {
  return {
    slug: author.slug,
    name: author.name,
    nameKhmer: author.nameKhmer ?? "",
    role: author.role ?? { en: "", km: "" },
    bio: author.bio ?? { en: "", km: "" },
    avatarSeed: author.avatarSeed,
    social: author.social,
    joinedAt: author.joinedAt.toISOString(),
    articleCount,
  };
}

export function toTagDTO(tag: TagDoc): TagDTO {
  return { slug: tag.slug, name: tag.name, usageCount: tag.usageCount ?? 0 };
}

export function toSponsorDTO(sponsor: SponsorDoc): SponsorDTO {
  return {
    slug: sponsor.slug,
    name: sponsor.name,
    nameKhmer: sponsor.nameKhmer,
    tagline: sponsor.tagline ?? { en: "", km: "" },
    website: sponsor.website,
    logoSeed: sponsor.logoId ? String(sponsor.logoId) : undefined,
  };
}

export function toAdUnitDTO(ad: AdvertisementDoc, image?: (MediaDoc & { _id: unknown }) | null, desktopImage?: (MediaDoc & { _id: unknown }) | null, mobileImage?: (MediaDoc & { _id: unknown }) | null): AdUnitDTO {
  return {
    id: String(ad._id),
    slot: ad.placement,
    sponsor: ad.sponsor,
    label: ad.label ?? { en: "Advertisement", km: "ពាណិជ្ជកម្ម" },
    targetUrl: ad.targetUrl,
    openInNewTab: ad.openInNewTab ?? false,
    image: mediaToImage(image),
    desktopImage: mediaToImage(desktopImage),
    mobileImage: mediaToImage(mobileImage),
  };
}

export function toBreakingDTO(item: BreakingNewsDoc, articleSlug?: string): BreakingItemDTO {
  return {
    id: String(item._id),
    headline: item.headline,
    articleSlug,
    startedAt: (item.startsAt ?? item.createdAt).toISOString(),
  };
}

export function mediaUrl(key: string): string {
  return `${env.MINIO_PUBLIC_URL}/${env.MINIO_BUCKET}/${key}`;
}
