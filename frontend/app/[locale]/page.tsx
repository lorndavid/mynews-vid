import { BreakingBar } from "@/components/news/breaking-bar";
import { HeroStory } from "@/components/news/hero-story";
import { LatestNews } from "@/components/news/latest-news";
import { CategorySection } from "@/components/news/category-section";
import { MultimediaSection } from "@/components/news/multimedia-section";
import { EditorsPicks } from "@/components/news/editors-picks";
import { MostRead } from "@/components/news/most-read";
import { SponsoredSection } from "@/components/news/sponsored-section";
import { NewsletterSignup } from "@/components/news/newsletter-signup";
import { TrendingTopics } from "@/components/news/trending-news";
import { LeaderboardAd, AdBanner } from "@/components/advertising/ad-banner";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { resolveLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { loadHomepage } from "@/lib/api/data";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  const {
    breaking: breakingItems,
    featured,
    latest,
    sections,
    videos,
    photos,
    mostRead,
    picks,
    sponsored,
    leaderboard,
    sidebar,
    inContent,
  } = await loadHomepage();
  const [main, ...secondary] = featured;

  return (
    <div>
      <h1 className="sr-only">
        {locale === "km" ? "សូវ៉ាន់ — ព័ត៌មានកម្ពុជា ប្រចាំថ្ងៃ" : "Sovann — Cambodia's daily news"}
      </h1>
      <BreakingBar items={breakingItems} locale={locale} />

      <Container className="py-4 sm:py-5">
        {/* Top of the paper: the day's lead story + secondary rail */}
        <Reveal>
          {main && secondary.length > 0 && (
            <HeroStory main={main} secondary={secondary.slice(0, 3)} locale={locale} />
          )}
        </Reveal>

        {/* Ad — after the hero, before the news flow */}
        {leaderboard && (
          <div className="mt-8 sm:mt-10">
            <LeaderboardAd label={leaderboard.label[locale]} sponsorSlug={leaderboard.sponsor} locale={locale} ad={leaderboard} />
          </div>
        )}

        {/* Latest + Trending band */}
        <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <Reveal>
              <SectionHeading title={t(locale, "latest.title")} subtitle={t(locale, "latest.subtitle")} />
              <LatestNews articles={latest} locale={locale} />
            </Reveal>
          </div>
          <aside className="min-w-0 lg:col-span-4" aria-label={t(locale, "trending.title")}>
            <Reveal delay={80}>
              <TrendingTopics locale={locale} />
              {sidebar && (
                <div className="mt-6">
                  <AdBanner slot="sidebar" label={sidebar.label[locale]} sponsorSlug={sidebar.sponsor} locale={locale} ad={sidebar} />
                </div>
              )}
            </Reveal>
          </aside>
        </div>

        {/* Category sections — each with its own editorial layout */}
        <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
          {sections.map(({ category, articles }, i) => (
            <Reveal key={category.slug} delay={i * 40}>
              <CategorySection category={category} articles={articles} locale={locale} />
              {/* Editorial → ad → editorial rhythm between sections */}
              {inContent && i === 2 && (
                <div className="mt-10 sm:mt-12">
                  <AdBanner slot="in-content" label={inContent.label[locale]} sponsorSlug={inContent.sponsor} locale={locale} ad={inContent} />
                </div>
              )}
            </Reveal>
          ))}

          <Reveal delay={60}>
            <EditorsPicks articles={picks} locale={locale} />
          </Reveal>

          <Reveal delay={40}>
            <MultimediaSection videos={videos} photos={photos} locale={locale} />
          </Reveal>

          <Reveal delay={40}>
            <MostRead articles={mostRead} locale={locale} />
          </Reveal>

          <Reveal delay={40}>
            <SponsoredSection articles={sponsored} locale={locale} />
          </Reveal>

          <Reveal delay={40}>
            <NewsletterSignup locale={locale} />
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
