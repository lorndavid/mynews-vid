import type { Request } from "express";
import { Types } from "mongoose";
import { Category, type CategoryDoc } from "../../models/category";
import { Article } from "../../models/article";
import { ConflictError, NotFoundError, ValidationError } from "../../utils/errors";
import { uniqueSlug } from "../../utils/slugify";
import { toCategoryDTO } from "../../utils/dto";
import { cacheDel, cacheDelPattern, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

/** Map a (possibly parent-populated) lean category doc to the public DTO. */
function toCategoryDto(doc: Record<string, unknown>): ReturnType<typeof toCategoryDTO> {
  return toCategoryDTO(doc as never);
}

export async function listPublic() {
  const cached = await cacheGet<ReturnType<typeof toCategoryDTO>[]>(cacheKeys.categories);
  if (cached) return cached;
  const docs = await Category.find({ status: "active", deletedAt: null }).sort({ order: 1 }).populate("parent", "slug name").lean();
  const items = docs.map((d) => toCategoryDto(d as unknown as Record<string, unknown>));
  await cacheSet(cacheKeys.categories, items, 600);
  return items;
}

export async function getBySlug(slug: string) {
  const doc = await Category.findOne({ slug, deletedAt: null }).populate("parent", "slug name").lean();
  if (!doc) throw new NotFoundError("Category");
  return toCategoryDto(doc as unknown as Record<string, unknown>);
}

export async function listAdmin() {
  const docs = await Category.find({ deletedAt: null }).sort({ order: 1, createdAt: -1 }).populate("parent", "slug name").lean();
  return docs.map((d) => toCategoryDto(d as unknown as Record<string, unknown>));
}

export interface CategoryInput {
  name: { en: string; km: string };
  slug?: string;
  description?: { en?: string; km?: string };
  parent?: string;
  order?: number;
  layout?: string;
  status?: string;
  icon?: string;
}

/** Resolve a parent reference given as either a slug or a Mongo id. */
async function resolveParentId(parentRef?: string): Promise<Types.ObjectId | null> {
  if (!parentRef) return null;
  if (Types.ObjectId.isValid(parentRef)) {
    const byId = await Category.findById(parentRef).select("_id").lean();
    if (byId) return byId._id;
  }
  const bySlug = await Category.findOne({ slug: parentRef }).select("_id").lean();
  return bySlug?._id ?? null;
}

export async function createCategory(input: CategoryInput, req: Request) {
  const parentId = await resolveParentId(input.parent);
  if (input.parent && !parentId) throw new ValidationError("Parent category not found");
  const slug = await uniqueSlug(input.slug || input.name.en || input.name.km, async (s) => {
    const exists = await Category.findOne({ slug: s }).select("_id").lean();
    return !!exists;
  });
  const doc = await Category.create({
    slug,
    name: input.name,
    description: input.description ? { en: input.description.en ?? "", km: input.description.km ?? "" } : { en: "", km: "" },
    parent: parentId ?? null,
    order: input.order ?? 0,
    layout: input.layout as CategoryDoc["layout"],
    status: (input.status as "active" | "inactive") ?? "active",
    icon: input.icon,
  });
  await audit(req, "create", "category", String(doc._id), { slug });
  await cacheDel(cacheKeys.categories, cacheKeys.homepage);
  await cacheDelPattern("category:*");
  return toCategoryDto(doc as unknown as Record<string, unknown>);
}

export async function updateCategory(id: string, input: CategoryInput, req: Request) {
  const doc = await Category.findById(id);
  if (!doc) throw new NotFoundError("Category");
  if (input.parent) {
    if (input.parent === id || input.parent === doc.slug) throw new ValidationError("A category cannot be its own parent");
    const parentId = await resolveParentId(input.parent);
    if (!parentId) throw new ValidationError("Parent category not found");
    doc.parent = parentId;
  }
  if (input.name) doc.name = input.name;
  if (input.description) doc.description = { en: input.description.en ?? "", km: input.description.km ?? "" };
  if (input.order !== undefined) doc.order = input.order;
  if (input.layout !== undefined) doc.layout = input.layout as CategoryDoc["layout"];
  if (input.status !== undefined) doc.status = input.status as "active" | "inactive";
  if (input.icon !== undefined) doc.icon = input.icon;
  if (input.slug && input.slug !== doc.slug) {
    const slug = await uniqueSlug(input.slug, async (s) => {
      const exists = await Category.findOne({ slug: s, _id: { $ne: doc._id } }).select("_id").lean();
      return !!exists;
    });
    doc.slug = slug;
  }
  await doc.save();
  await audit(req, "update", "category", id, { slug: doc.slug });
  await cacheDel(cacheKeys.categories, cacheKeys.homepage);
  await cacheDelPattern("category:*");
  return toCategoryDto(doc as unknown as Record<string, unknown>);
}

export async function deleteCategory(id: string, req: Request) {
  const doc = await Category.findById(id);
  if (!doc) throw new NotFoundError("Category");
  const used = await Article.countDocuments({ category: doc._id, deletedAt: null });
  if (used > 0) throw new ConflictError(`Category is used by ${used} article(s). Reassign them first.`);
  await doc.deleteOne();
  await audit(req, "delete", "category", id);
  await cacheDel(cacheKeys.categories, cacheKeys.homepage);
  await cacheDelPattern("category:*");
  return { ok: true };
}

/** Internal helper — used by search filtering. */
export async function categoryIdBySlug(slug: string): Promise<Types.ObjectId | null> {
  const doc = await Category.findOne({ slug }).select("_id").lean();
  return doc?._id ?? null;
}
