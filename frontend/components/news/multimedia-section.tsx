import { ArticleCard } from "./article-card";
import { StoryRail } from "./story-rail";
import { SectionHeading } from "../ui/section-heading";
import { t } from "@/lib/i18n";
import type { Article, Locale } from "@/lib/types";

/** Video + photo stories. Never autoplays audio/video. */
export function MultimediaSection({
  videos,
  photos,
  locale,
}: {
  videos: Article[];
  photos: Article[];
  locale: Locale;
}) {
  const videoStories = videos.slice(0, 6);
  const photoStories = photos.slice(0, 6);
  if (videoStories.length === 0 && photoStories.length === 0) return null;

  return (
    <section aria-label={t(locale, "multimedia.title")}>
      {videoStories.length > 0 && (
        <div>
          <SectionHeading title={t(locale, "video.section")} />
          <StoryRail ariaLabel={t(locale, "video.section")} className="-mt-1">
            {videoStories.map((a) => (
              <div key={a.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[30%] xl:w-[23.5%]">
                <ArticleCard
                  article={a}
                  locale={locale}
                  showExcerpt={false}
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 30vw"
                />
              </div>
            ))}
          </StoryRail>
        </div>
      )}

      {photoStories.length > 0 && (
        <div className={videoStories.length > 0 ? "mt-8" : undefined}>
          <SectionHeading title={t(locale, "photos.title")} />
          <StoryRail ariaLabel={t(locale, "photos.title")} className="-mt-1">
            {photoStories.map((a) => (
              <div key={a.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[30%] xl:w-[23.5%]">
                <ArticleCard
                  article={a}
                  locale={locale}
                  showExcerpt={false}
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 30vw"
                />
              </div>
            ))}
          </StoryRail>
        </div>
      )}
    </section>
  );
}
