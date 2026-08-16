import { fetchSearch } from "@/lib/api/data";
import { getCategory } from "@/lib/data";

/**
 * Lightweight JSON search endpoint used by the command palette for live
 * results. Reads from the backend when the API is enabled and falls back
 * to the mock index otherwise — the response shape never changes.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const limit = Math.min(8, Math.max(1, Number(searchParams.get("limit")) || 6));

  if (!q) {
    return Response.json({ items: [] });
  }

  const { items, total } = await fetchSearch({ q }, 1, limit);

  return Response.json({
    total,
    items: items.map((a) => ({
      slug: a.slug,
      title: a.title,
      excerpt: a.excerpt,
      category: a.category,
      categoryName: getCategory(a.category)?.name ?? { en: "", km: "" },
      type: a.type,
      publishedAt: a.publishedAt,
    })),
  });
}
