"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { placeholderSrc } from "@/lib/images";
import type { ArticleImage as ArticleImageType, AspectRatio } from "@/lib/types";

const ASPECT_CLASS: Record<AspectRatio, string> = {
  "16:9": "aspect-[16/9]",
  "4:3": "aspect-[4/3]",
  "1:1": "aspect-square",
};

/**
 * Article image with graceful fallback: if the remote mock photo fails to
 * load, a local brand-tinted placeholder is shown instead (no broken image).
 */
export function ArticleImage({
  image,
  alt,
  sizes,
  priority = false,
  className,
  eager = false,
}: {
  image: ArticleImageType;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  const variant = useMemo(() => {
    let h = 0;
    for (let i = 0; i < image.seed.length; i++) h = (h * 31 + image.seed.charCodeAt(i)) % 6;
    return h + 1;
  }, [image.seed]);

  const src = failed ? placeholderSrc(variant) : image.src;

  // Dev MinIO URLs (`localhost:9000` / `minio:9000`) are reachable from the
  // browser but not from inside the frontend container, so the next/image
  // optimizer would fail on them. Serve those unoptimized (the browser loads
  // MinIO directly); a real production CDN host keeps optimization.
  const unoptimized = /^https?:\/\/(localhost|minio|127\.0\.0\.1)(:\d+)?\//.test(image.src);

  return (
    <div className={cn("relative overflow-hidden bg-line/40", ASPECT_CLASS[image.aspectRatio], className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
        priority={priority}
        loading={priority || eager ? "eager" : "lazy"}
        unoptimized={unoptimized}
        onError={() => setFailed(true)}
        className={cn("object-cover", failed && "object-contain")}
      />
    </div>
  );
}
