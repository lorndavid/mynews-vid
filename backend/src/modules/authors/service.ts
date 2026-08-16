import type { Request } from "express";
import { Author } from "../../models/author";
import { Article } from "../../models/article";
import { ConflictError, NotFoundError, ValidationError } from "../../utils/errors";
import { uniqueSlug } from "../../utils/slugify";
import { toAuthorDTO } from "../../utils/dto";
import { cacheDel, cacheDelPattern, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

async function withCounts(author: { _id: unknown; slug: string }, list: boolean) {
  const count = await Article.countDocuments({ author: author._id, status: "published", deletedAt: null });
  return toAuthorDTO(author as never, count);
}

export async function listPublic() {
  const cached = await cacheGet<ReturnType<typeof toAuthorDTO>[]>(cacheKeys.authors);
  if (cached) return cached;
  const docs = await Author.find({ status: "active", deletedAt: null }).sort({ name: 1 }).lean();
  const items = await Promise.all(docs.map((d) => withCounts(d, true)));
  await cacheSet(cacheKeys.authors, items, 600);
  return items;
}

export async function getBySlug(slug: string) {
  const cached = await cacheGet<ReturnType<typeof toAuthorDTO>>(cacheKeys.author(slug));
  if (cached) return cached;
  const doc = await Author.findOne({ slug, status: "active", deletedAt: null }).lean();
  if (!doc) throw new NotFoundError("Author");
  const item = await withCounts(doc, false);
  await cacheSet(cacheKeys.author(slug), item, 600);
  return item;
}

export async function listAdmin() {
  const docs = await Author.find({ deletedAt: null }).sort({ name: 1 }).lean();
  return Promise.all(docs.map((d) => withCounts(d, true)));
}

export interface AuthorInput {
  name: string;
  nameKhmer?: string;
  role?: { en?: string; km?: string };
  bio?: { en?: string; km?: string };
  avatarSeed?: string;
  email?: string;
  social?: { facebook?: string; telegram?: string; x?: string };
  status?: string;
}

export async function createAuthor(input: AuthorInput, req: Request) {
  const slug = await uniqueSlug(input.name, async (s) => {
    const exists = await Author.findOne({ slug: s }).select("_id").lean();
    return !!exists;
  });
  const doc = await Author.create({
    slug,
    name: input.name,
    nameKhmer: input.nameKhmer ?? "",
    role: input.role ? { en: input.role.en ?? "", km: input.role.km ?? "" } : { en: "", km: "" },
    bio: input.bio ? { en: input.bio.en ?? "", km: input.bio.km ?? "" } : { en: "", km: "" },
    avatarSeed: input.avatarSeed,
    email: input.email,
    social: input.social,
    status: (input.status as "active" | "inactive") ?? "active",
  });
  await audit(req, "create", "author", String(doc._id), { slug });
  await cacheDel(cacheKeys.authors);
  await cacheDelPattern("author:*");
  return toAuthorDTO(doc);
}

export async function updateAuthor(id: string, input: AuthorInput, req: Request) {
  const doc = await Author.findById(id);
  if (!doc) throw new NotFoundError("Author");
  if (input.name) doc.name = input.name;
  if (input.nameKhmer !== undefined) doc.nameKhmer = input.nameKhmer;
  if (input.role) doc.role = { en: input.role.en ?? "", km: input.role.km ?? "" };
  if (input.bio) doc.bio = { en: input.bio.en ?? "", km: input.bio.km ?? "" };
  if (input.avatarSeed !== undefined) doc.avatarSeed = input.avatarSeed;
  if (input.email !== undefined) doc.email = input.email;
  if (input.social !== undefined) doc.social = input.social;
  if (input.status !== undefined) doc.status = input.status as "active" | "inactive";
  await doc.save();
  await audit(req, "update", "author", id);
  await cacheDel(cacheKeys.authors);
  await cacheDelPattern("author:*");
  return toAuthorDTO(doc);
}

export async function deleteAuthor(id: string, req: Request) {
  const doc = await Author.findById(id);
  if (!doc) throw new NotFoundError("Author");
  const used = await Article.countDocuments({ author: doc._id, deletedAt: null });
  if (used > 0) throw new ConflictError(`Author has ${used} article(s). Reassign them first.`);
  await doc.deleteOne();
  await audit(req, "delete", "author", id);
  await cacheDel(cacheKeys.authors);
  await cacheDelPattern("author:*");
  return { ok: true };
}
