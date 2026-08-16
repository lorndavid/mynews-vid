import { fetchLatest } from "@/lib/api/data";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

/**
 * Google News sitemap. Only recent articles belong in the news portion —
 * keep the window tight (48h) and refresh frequently, per Google guidance.
 */
export async function GET() {
  const cutoff = Date.now() - 48 * 60 * 60 * 1000;
  const recent = (await fetchLatest(1000)).filter((a) => new Date(a.publishedAt).getTime() >= cutoff);

  const editions = [
    { locale: "km", lang: "km", label: "km" },
    { locale: "en", lang: "en", label: "en" },
  ] as const;

  const urls = recent
    .flatMap((article) =>
      editions.map((edition) => {
        const iso = new Date(article.publishedAt).toISOString();
        return `
  <url>
    <loc>${SITE_URL}/${edition.locale}/article/${article.slug}</loc>
    <news:news>
      <news:publication>
        <news:name>Sovann</news:name>
        <news:language>${edition.lang}</news:language>
      </news:publication>
      <news:publication_date>${iso}</news:publication_date>
      <news:title>${escapeXml(article.title[edition.label])}</news:title>
    </news:news>
  </url>`;
      }),
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
