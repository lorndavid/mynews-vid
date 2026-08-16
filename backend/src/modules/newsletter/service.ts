import crypto from "node:crypto";
import type { Request } from "express";
import { NewsletterSubscriber } from "../../models/newsletter-subscriber";
import { ConflictError } from "../../utils/errors";
import { parsePage } from "../../utils/api";
import { audit } from "../../models/audit-log";

export async function subscribe(email: string) {
  const normalized = email.toLowerCase().trim();
  const existing = await NewsletterSubscriber.findOne({ email: normalized });
  if (existing && existing.status === "subscribed") {
    return { id: String(existing._id), status: "subscribed", already: true };
  }
  if (existing) {
    existing.status = "subscribed";
    existing.unsubscribeToken = crypto.randomBytes(24).toString("hex");
    await existing.save();
    return { id: String(existing._id), status: "subscribed" };
  }
  const doc = await NewsletterSubscriber.create({
    email: normalized,
    status: "subscribed",
    unsubscribeToken: crypto.randomBytes(24).toString("hex"),
  });
  return { id: String(doc._id), status: "subscribed" };
}

export async function unsubscribe(token: string) {
  const doc = await NewsletterSubscriber.findOne({ unsubscribeToken: token });
  if (!doc) return { ok: false };
  doc.status = "unsubscribed";
  await doc.save();
  return { ok: true };
}

export async function listAdmin(query: Record<string, unknown>) {
  const { page, pageSize, skip, limit } = parsePage(query);
  const filter: Record<string, unknown> = {};
  if (query.status) filter.status = query.status;
  if (query.q) filter.email = { $regex: String(query.q), $options: "i" };
  const [total, docs] = await Promise.all([
    NewsletterSubscriber.countDocuments(filter),
    NewsletterSubscriber.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
  ]);
  return {
    items: docs.map((d) => ({ id: String(d._id), email: d.email, status: d.status, createdAt: d.createdAt.toISOString() })),
    total,
    page,
    pageSize,
  };
}

export async function recordAudit(req: Request) {
  await audit(req, "subscribe", "newsletter");
}

export { ConflictError };
