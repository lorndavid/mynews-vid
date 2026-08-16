import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SavedArticles } from "@/components/saved/saved-articles";
import { resolveLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";
import { staticPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  return staticPageMetadata(t(locale, "saved.title"), t(locale, "saved.emptyHint"), `/${locale}/saved`, locale);
}

export default async function SavedPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = resolveLocale((await params).locale);

  return (
    <Container className="py-8 sm:py-12">
      <header className="max-w-2xl border-b border-line pb-6">
        <h1 className="text-h1">{t(locale, "saved.title")}</h1>
      </header>
      <div className="mt-10">
        <SavedArticles locale={locale} />
      </div>
    </Container>
  );
}
