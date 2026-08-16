import type { Article, ArticleImage, ContentBlock, Localized } from "../types";
import { makeImage } from "../images";

/** Build a Localized string from [en, km]. */
export const L = (en: string, km: string): Localized => ({ en, km });

export const para = (en: string, km: string): ContentBlock => ({
  type: "paragraph",
  text: L(en, km),
});

export const heading = (en: string, km: string): ContentBlock => ({
  type: "heading",
  text: L(en, km),
});

export const quote = (en: string, km: string, attributionEn?: string, attributionKm?: string): ContentBlock => ({
  type: "quote",
  text: L(en, km),
  attribution:
    attributionEn && attributionKm ? L(attributionEn, attributionKm) : undefined,
});

export const bulletList = (...items: Array<[string, string]>): ContentBlock => ({
  type: "list",
  items: items.map(([en, km]) => L(en, km)),
});

export const imageBlock = (
  seed: string,
  altEn: string,
  altKm: string,
  captionEn?: string,
  captionKm?: string,
  aspectRatio: ArticleImage["aspectRatio"] = "16:9",
): ContentBlock => ({
  type: "image",
  image: makeImage(seed, L(altEn, altKm), {
    caption: captionEn && captionKm ? L(captionEn, captionKm) : undefined,
    aspectRatio,
  }),
});

function estimateReadingTime(blocks: ContentBlock[]): number {
  let words = 0;
  for (const block of blocks) {
    switch (block.type) {
      case "paragraph":
      case "heading":
        words += block.text.en.split(/\s+/).length;
        break;
      case "quote":
        words += block.text.en.split(/\s+/).length + (block.attribution ? 6 : 0);
        break;
      case "list":
        words += block.items.reduce((n, item) => n + item.en.split(/\s+/).length, 0);
        break;
      case "image":
        break;
    }
  }
  return Math.max(2, Math.min(14, Math.round(words / 200)));
}

export interface ArticleInput {
  slug: string;
  title: [string, string];
  excerpt: [string, string];
  category: string;
  author: string;
  imageSeed: string;
  imageAlt: [string, string];
  imageCaption?: [string, string];
  imageAspect?: ArticleImage["aspectRatio"];
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  views: number;
  type?: Article["type"];
  isFeatured?: boolean;
  isEditorsPick?: boolean;
  isBreaking?: boolean;
  videoDuration?: string;
  photoCount?: number;
  sponsoredBy?: string;
  content: ContentBlock[];
}

/** Build a full Article record from compact authoring input. */
export function article(input: ArticleInput): Article {
  const {
    slug,
    title,
    excerpt,
    category,
    author,
    imageSeed,
    imageAlt,
    imageCaption,
    imageAspect,
    publishedAt,
    updatedAt,
    tags,
    views,
    type,
    isFeatured,
    isEditorsPick,
    isBreaking,
    videoDuration,
    photoCount,
    sponsoredBy,
    content,
  } = input;

  return {
    id: slug,
    slug,
    title: L(title[0], title[1]),
    excerpt: L(excerpt[0], excerpt[1]),
    content,
    category,
    author,
    featuredImage: makeImage(imageSeed, L(imageAlt[0], imageAlt[1]), {
      caption: imageCaption ? L(imageCaption[0], imageCaption[1]) : undefined,
      aspectRatio: imageAspect,
    }),
    publishedAt,
    updatedAt,
    readingTime: estimateReadingTime(content),
    tags,
    views,
    type: type ?? "news",
    ...(isFeatured ? { isFeatured: true } : {}),
    ...(isEditorsPick ? { isEditorsPick: true } : {}),
    ...(isBreaking ? { isBreaking: true } : {}),
    ...(videoDuration ? { videoDuration } : {}),
    ...(photoCount ? { photoCount } : {}),
    ...(sponsoredBy ? { sponsoredBy } : {}),
  };
}
