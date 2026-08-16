import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Avatar } from "@/components/ui/avatar";
import { fetchAuthors, ensureTaxonomy } from "@/lib/api/data";
import { resolveLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { authorHref } from "@/lib/links";
import { staticPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(t(locale, "authors.title"), t(locale, "authors.subtitle"), `/${locale}/authors`, locale);
}

export default async function AuthorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  const [authors] = await Promise.all([fetchAuthors(), ensureTaxonomy()]);

  return (
    <Container className="py-8 sm:py-12">
      <header className="max-w-2xl border-b border-line pb-6">
        <h1 className="text-h1">{t(locale, "authors.title")}</h1>
        <p className="mt-2 text-body text-muted">{t(locale, "authors.subtitle")}</p>
      </header>

      <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {authors.map((author) => (
          <Link
            key={author.slug}
            href={authorHref(locale, author.slug)}
            className="group rounded-md border border-line bg-surface p-5 transition-shadow hover:shadow-card-hover"
          >
            <div className="flex items-center gap-4">
              <Avatar seed={author.avatarSeed} name={author.name} className="size-14" />
              <div>
                <h2 className="text-h4 group-hover:text-accent">{author.name}</h2>
                <p className="text-caption text-muted">{author.nameKhmer}</p>
              </div>
            </div>
            <p className="mt-3 text-kicker text-accent">{author.role[locale]}</p>
            <p className="mt-2 text-body-sm text-muted line-clamp-3">{author.bio[locale]}</p>
            <p className="mt-3 text-caption text-faint">
              {author.articleCount ?? 0} {t(locale, "articles.count")}
            </p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
