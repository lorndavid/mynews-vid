import type { Request } from "express";
import { Sponsor } from "../../models/sponsor";
import { Article } from "../../models/article";
import { ConflictError, NotFoundError } from "../../utils/errors";
import { uniqueSlug } from "../../utils/slugify";
import { toSponsorDTO } from "../../utils/dto";
import { cacheDel, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

export async function listPublic() {
  const cached = await cacheGet<ReturnType<typeof toSponsorDTO>[]>("sponsors");
  if (cached) return cached;
  const docs = await Sponsor.find({ status: "active", deletedAt: null }).sort({ name: 1 }).lean();
  const items = docs.map(toSponsorDTO);
  await cacheSet("sponsors", items, 600);
  return items;
}

/** Sponsored articles (clearly labeled for the frontend). */
export async function listSponsoredArticles() {
  const cached = await cacheGet<unknown[]>(cacheKeys.sponsored);
  if (cached) return cached;
  const docs = await Article.find({ status: "published", deletedAt: null, type: "sponsored" })
    .populate([{ path: "category", select: "slug name" }, { path: "author", select: "slug name" }, { path: "tags", select: "slug name" }, { path: "featuredImage" }, { path: "sponsoredBy", select: "slug name nameKhmer tagline" }])
    .sort({ publishedAt: -1 })
    .limit(12)
    .lean();
  const { toArticleDTO, toPublicArticleDTO } = await import("../../utils/dto");
  const items = docs.map((d) => toPublicArticleDTO(toArticleDTO(d as never)));
  await cacheSet(cacheKeys.sponsored, items, 300);
  return items;
}

export async function listAdmin() {
  const docs = await Sponsor.find({ deletedAt: null }).sort({ name: 1 }).lean();
  return Promise.all(
    docs.map(async (d) => {
      const count = await Article.countDocuments({ sponsoredBy: d._id, deletedAt: null });
      return { ...toSponsorDTO(d), status: d.status, articleCount: count };
    }),
  );
}

export interface SponsorInput {
  name: string;
  nameKhmer?: string;
  tagline?: { en?: string; km?: string };
  website?: string;
  logoId?: string;
  status?: string;
}

export async function createSponsor(input: SponsorInput, req: Request) {
  const slug = await uniqueSlug(input.name, async (s) => {
    const exists = await Sponsor.findOne({ slug: s }).select("_id").lean();
    return !!exists;
  });
  const doc = await Sponsor.create({
    slug,
    name: input.name,
    nameKhmer: input.nameKhmer,
    tagline: input.tagline ? { en: input.tagline.en ?? "", km: input.tagline.km ?? "" } : { en: "", km: "" },
    website: input.website,
    logoId: input.logoId,
    status: (input.status as "active" | "inactive") ?? "active",
  });
  await audit(req, "create", "sponsor", String(doc._id), { slug });
  await cacheDel("sponsors", cacheKeys.sponsored);
  return toSponsorDTO(doc);
}

export async function updateSponsor(id: string, input: SponsorInput, req: Request) {
  const doc = await Sponsor.findById(id);
  if (!doc) throw new NotFoundError("Sponsor");
  if (input.name) doc.name = input.name;
  if (input.nameKhmer !== undefined) doc.nameKhmer = input.nameKhmer;
  if (input.tagline) doc.tagline = { en: input.tagline.en ?? "", km: input.tagline.km ?? "" };
  if (input.website !== undefined) doc.website = input.website;
  if (input.logoId !== undefined) doc.logoId = input.logoId as never;
  if (input.status !== undefined) doc.status = input.status as "active" | "inactive";
  await doc.save();
  await audit(req, "update", "sponsor", id);
  await cacheDel("sponsors", cacheKeys.sponsored);
  return toSponsorDTO(doc);
}

export async function deleteSponsor(id: string, req: Request) {
  const doc = await Sponsor.findById(id);
  if (!doc) throw new NotFoundError("Sponsor");
  const used = await Article.countDocuments({ sponsoredBy: doc._id, deletedAt: null });
  if (used > 0) throw new ConflictError(`Sponsor is used by ${used} sponsored article(s).`);
  await doc.deleteOne();
  await audit(req, "delete", "sponsor", id);
  await cacheDel("sponsors", cacheKeys.sponsored);
  return { ok: true };
}
