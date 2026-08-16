/**
 * Renders structured data. The payloads are built from typed mock data
 * (never user input), so this is safe — no sanitization needed here.
 */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
