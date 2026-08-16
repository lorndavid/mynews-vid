import type { AspectRatio, ArticleImage } from "./types";

/**
 * Image system.
 *
 * Mock data references deterministic seeded photos from picsum.photos so
 * the same story always renders the same image at any requested size.
 * `ArticleImage.src` is the single source of truth for an image; when a
 * real CMS/CDN arrives, only the resolution step here changes.
 */

const PICSUM = "https://picsum.photos/seed";

export function imageUrl(seed: string, width: number, height: number): string {
  return `${PICSUM}/${encodeURIComponent(seed)}/${width}/${height}`;
}

const RATIO_DIMS: Record<AspectRatio, { width: number; height: number }> = {
  "16:9": { width: 1600, height: 900 },
  "4:3": { width: 1200, height: 900 },
  "1:1": { width: 900, height: 900 },
};

/** Build a full ArticleImage from a seed + aspect ratio. */
export function makeImage(
  seed: string,
  alt: { en: string; km: string },
  opts: Partial<ArticleImage> = {},
): ArticleImage {
  const aspectRatio = opts.aspectRatio ?? "16:9";
  const { width, height } = RATIO_DIMS[aspectRatio];
  return {
    src: imageUrl(seed, width, height),
    seed,
    alt,
    caption: opts.caption,
    credit: opts.credit ?? { en: "Sovann / Illustrative", km: "សូវ៉ាន់ / រូបភាពបង្ហាញ" },
    width: opts.width ?? width,
    height: opts.height ?? height,
    aspectRatio,
  };
}

/** Request the same image at a specific display size (next/image `src`). */
export function sizedSrc(image: ArticleImage, width: number, height?: number): string {
  const h = height ?? Math.round((width * image.height) / image.width);
  return imageUrl(image.seed, width, h);
}

/** Local fallback placeholder (used when a remote image fails). */
export function placeholderSrc(variant: number): string {
  return `/placeholders/fallback-${((variant % 6) + 1)}.svg`;
}
