import { ArticleShare } from "./article-share";
import type { Locale } from "@/lib/types";

/**
 * Desktop floating share rail — appears to the left of the reading column
 * on xl screens. Mobile uses the inline share buttons in the byline.
 */
export function ShareRail({ locale, title }: { locale: Locale; title: string }) {
  return (
    <div className="pointer-events-none absolute left-0 top-2 hidden xl:block">
      <div className="pointer-events-auto">
        <ArticleShare locale={locale} title={title} variant="rail" />
      </div>
    </div>
  );
}
