import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mail } from "lucide-react";
import { FacebookIcon, TelegramIcon, XIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/container";
import { Avatar } from "@/components/ui/avatar";
import { Breadcrumbs, type Crumb } from "@/components/navigation/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";
import { ArticleCard } from "@/components/news/article-card";
import { NewsletterSignup } from "@/components/news/newsletter-signup";
import { JsonLd } from "@/components/seo/json-ld";
import { fetchAuthor, fetchAuthorArticles, ensureTaxonomy } from "@/lib/api/data";
import { resolveLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { authorJsonLd, authorMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/dates";
import { staticHref } from "@/lib/links";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: localeRaw, slug } = await params;
  const author = await fetchAuthor(slug);
  if (!author) return {};
  return authorMetadata(author, resolveLocale(localeRaw));
}

export default async function AuthorPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: localeRaw, slug } = await params;
  const locale = resolveLocale(localeRaw);

  const [author, articles] = await Promise.all([fetchAuthor(slug), fetchAuthorArticles(slug, 30), ensureTaxonomy()]);
  if (!author) notFound();

  const count = author.articleCount ?? articles.length;

  const crumbs: Crumb[] = [{ label: t(locale, "authors.title"), href: staticHref(locale, "/authors") }, { label: author.name }];
  const socials = [
    author.social?.facebook ? { label: "Facebook", href: author.social.facebook, Icon: FacebookIcon } : null,
    author.social?.telegram ? { label: "Telegram", href: author.social.telegram, Icon: TelegramIcon } : null,
    author.social?.x ? { label: "X", href: author.social.x, Icon: XIcon } : null,
    author.social?.email ? { label: "Email", href: `mailto:${author.social.email}`, Icon: Mail } : null,
  ].filter(Boolean) as Array<{ label: string; href: string; Icon: typeof FacebookIcon }>;

  return (
    <Container className="py-8 sm:py-10">
      <Breadcrumbs items={crumbs} locale={locale} className="mb-6" />

      <header className="rounded-md border border-line bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <Avatar seed={author.avatarSeed} name={author.name} className="size-20 sm:size-24" />
          <div className="min-w-0 flex-1">
            <h1 className="text-h2">{author.name}</h1>
            <p className="text-caption font-medium text-muted">
              {author.nameKhmer} · {author.role[locale]}
            </p>
            <p className="mt-3 max-w-2xl text-body text-ink-soft">{author.bio[locale]}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${author.name} on ${label}`}
                  className="flex size-9 items-center justify-center rounded-sm border border-line-strong text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
              <span className="ml-1 text-caption text-faint">
                {count} {t(locale, "articles.count")} · {t(locale, "published")}{" "}
                {formatDate(author.joinedAt, locale)}
              </span>
            </div>
          </div>
        </div>
      </header>

      <section aria-label={t(locale, "category.latest")} className="mt-10">
        <SectionHeading title={t(locale, "category.latest")} />
        {articles.length > 0 ? (
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} locale={locale} showExcerpt={false} sizes="(max-width: 768px) 100vw, 33vw" />
            ))}
          </div>
        ) : (
          <p className="text-body text-muted">{t(locale, "results.empty")}</p>
        )}
      </section>

      <div className="mt-12">
        <NewsletterSignup locale={locale} />
      </div>

      <JsonLd data={authorJsonLd(author, locale)} />
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: t(locale, "breadcrumb.home"), item: "/" },
          { name: t(locale, "authors.title"), item: "/authors" },
          { name: author.name },
        ])}
      />
    </Container>
  );
}
