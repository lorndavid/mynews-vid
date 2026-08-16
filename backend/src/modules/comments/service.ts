import type { Request } from "express";
import { Comment, type CommentStatus } from "../../models/comment";
import { Article } from "../../models/article";
import { NotFoundError } from "../../utils/errors";
import { parsePage } from "../../utils/api";
import { sanitizeText } from "../../utils/sanitize";
import { audit } from "../../models/audit-log";
import { notifyToAdmins } from "../notifications/service";

export async function listPublic(articleId: string, page = 1, pageSize = 20) {
  const skip = (page - 1) * pageSize;
  const filter = { article: articleId, status: "approved" as const };
  const [total, docs] = await Promise.all([
    Comment.countDocuments(filter),
    Comment.find(filter).sort({ createdAt: 1 }).skip(skip).limit(pageSize).lean(),
  ]);
  return {
    items: docs.map((c) => ({
      id: String(c._id),
      authorName: c.authorName,
      content: c.content,
      createdAt: c.createdAt.toISOString(),
    })),
    total,
    page,
    pageSize,
  };
}

export async function createPublic(articleId: string, input: { authorName: string; authorEmail: string; content: string }) {
  const article = await Article.findOne({ _id: articleId, status: "published", deletedAt: null }).select("_id").lean();
  if (!article) throw new NotFoundError("Article");

  const comment = await Comment.create({
    article: article._id,
    authorName: sanitizeText(input.authorName),
    authorEmail: sanitizeText(input.authorEmail).toLowerCase(),
    content: sanitizeText(input.content),
    status: "pending",
  });

  await notifyToAdmins(
    "comment_pending",
    { en: "New comment awaiting moderation", km: "មតិថ្មីកំពុងរង់ចាំការសម្របសម្រួល" },
    { en: `${input.authorName} commented on an article`, km: `${input.authorName} បានផ្ដល់មតិលើអត្ថបទមួយ` },
    "comment",
    String(comment._id),
    "comments.moderate",
  );

  return { id: String(comment._id), status: "pending" };
}

export async function listAdmin(query: Record<string, unknown>) {
  const { page, pageSize, skip, limit } = parsePage(query);
  const filter: Record<string, unknown> = {};
  if (query.status) filter.status = query.status;
  if (query.q) filter.content = { $regex: String(query.q), $options: "i" };
  if (query.reported === "true") filter.reported = true;

  const [total, docs] = await Promise.all([
    Comment.countDocuments(filter),
    Comment.find(filter)
      .populate("article", "slug title")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
  ]);
  return {
    items: docs.map((c) => ({
      id: String(c._id),
      authorName: c.authorName,
      authorEmail: c.authorEmail,
      content: c.content,
      status: c.status,
      reported: c.reported,
      reportReason: c.reportReason,
      article: c.article
        ? {
            id: String((c.article as { _id: unknown })._id),
            slug: (c.article as { slug?: string }).slug,
            title: (c.article as { title?: { en?: string; km?: string } }).title,
          }
        : null,
      createdAt: c.createdAt.toISOString(),
    })),
    total,
    page,
    pageSize,
  };
}

export async function moderate(ids: string[], action: "approve" | "reject" | "spam" | "delete", moderatorId: string, req: Request) {
  const status: CommentStatus = action === "approve" ? "approved" : action === "reject" ? "rejected" : action === "spam" ? "spam" : "deleted";
  await Comment.updateMany({ _id: { $in: ids } }, { $set: { status, moderatedBy: moderatorId, moderatedAt: new Date() } });
  await audit(req, action, "comment", ids.join(","), { count: ids.length });
  return { ok: true, count: ids.length };
}
