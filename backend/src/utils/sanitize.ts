import sanitizeHtml from "sanitize-html";
import type { ContentBlock } from "../models/article";
import type { Localized } from "../models/category";

const TEXT_TAGS = { allowedTags: [], allowedAttributes: {} };

/** Strip any HTML from a plain-text field. */
export function sanitizeText(value: string): string {
  return sanitizeHtml(value, TEXT_TAGS).trim();
}

function sanitizeLocalized(obj?: Partial<Localized> | null): Localized {
  return {
    en: sanitizeText(obj?.en ?? ""),
    km: sanitizeText(obj?.km ?? ""),
  };
}

/** Sanitize an entire localized content-block array (structured editor output). */
export function sanitizeBlocks(blocks: ContentBlock[]): ContentBlock[] {
  if (!Array.isArray(blocks)) return [];
  const out: ContentBlock[] = [];

  for (const block of blocks) {
    if (!block || typeof block !== "object") continue;
    switch (block.type) {
      case "paragraph":
      case "heading": {
        const b = block as { type: "paragraph" | "heading"; text: Localized };
        out.push({ type: b.type, text: sanitizeLocalized(b.text) });
        break;
      }
      case "quote": {
        const b = block as { type: "quote"; text: Localized; attribution?: Localized };
        out.push({ type: "quote", text: sanitizeLocalized(b.text), attribution: b.attribution ? sanitizeLocalized(b.attribution) : undefined });
        break;
      }
      case "list": {
        const b = block as { type: "list"; items: Localized[] };
        out.push({ type: "list", items: (b.items ?? []).map((i) => sanitizeLocalized(i)) });
        break;
      }
      case "image":
        // Image blocks carry a media reference + dimensions; keep as-is.
        out.push(block as ContentBlock);
        break;
      case "embed": {
        const b = block as { type: "embed"; url?: string; provider?: string };
        out.push({ type: "embed", url: sanitizeText(b.url ?? ""), provider: b.provider ? sanitizeText(b.provider) : undefined });
        break;
      }
      case "divider":
        out.push({ type: "divider" });
        break;
      case "callout": {
        const b = block as { type: "callout"; text: Localized };
        out.push({ type: "callout", text: sanitizeLocalized(b.text) });
        break;
      }
      default:
        out.push(block as ContentBlock);
    }
  }

  return out;
}
