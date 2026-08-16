import { fetchLatest } from "@/lib/api/data";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

/** RSS 2.0 feed of the 20 most recent stories (English edition). */
export async function GET() {
  const items = await fetchLatest(20);

  const itemXml = items
    .map((a) => {
      const pubDate = new Date(a.publishedAt).toUTCString();
      const description = escapeXml(a.excerpt.en);
      const title = escapeXml(a.title.en);
      const url = `${SITE_URL}/en/article/${a.slug}`;
      return `    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${description}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sovann — Cambodia's daily news</title>
    <link>${SITE_URL}</link>
    <description>Cambodian news magazine covering Cambodia, business, technology, sports, entertainment and lifestyle.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${itemXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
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
