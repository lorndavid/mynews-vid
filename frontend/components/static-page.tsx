import { Container } from "@/components/ui/container";
import type { Locale } from "@/lib/types";

export function localize(en: string, km: string, locale: Locale): string {
  return locale === "km" ? km : en;
}

export interface StaticSection {
  heading?: string;
  body?: string;
  list?: string[];
}

export function StaticPage({
  title,
  lede,
  sections,
  locale,
}: {
  title: string;
  lede?: string;
  sections: StaticSection[];
  locale: Locale;
}) {
  return (
    <Container className="py-8 sm:py-12">
      <article className="mx-auto max-w-3xl">
        <header>
          <h1 className="text-h1">{title}</h1>
          {lede && <p className="text-body-lg mt-4 text-ink-soft">{lede}</p>}
        </header>

        <div lang={locale} className="prose-article mt-8">
          {sections.map((section, i) => (
            <section key={i} className="mt-8">
              {section.heading && <h2>{section.heading}</h2>}
              {section.body && <p>{section.body}</p>}
              {section.list && (
                <ul>
                  {section.list.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>
    </Container>
  );
}
