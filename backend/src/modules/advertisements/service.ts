import { Advertisement, type AdPlacement, type AdStatus } from "../../models/advertisement";
import type { AuthRequest } from "../../middleware/auth";
import { Media } from "../../models/media";
import { NotFoundError } from "../../utils/errors";
import { parsePage } from "../../utils/api";
import { toAdUnitDTO, type AdUnitDTO } from "../../utils/dto";
import { cacheDel, cacheDelPattern, cacheGet, cacheSet, cacheKeys } from "../../utils/cache";
import { audit } from "../../models/audit-log";

function activeFilter() {
  const now = new Date();
  return {
    status: "active",
    deletedAt: null,
    // null startAt/endAt means "no start/end restriction".
    $and: [
      { $or: [{ startAt: null }, { startAt: { $lte: now } }] },
      { $or: [{ endAt: null }, { endAt: { $gte: now } }] },
    ],
  };
}

/** Active ads for the public site, optionally filtered by placement slot. */
export async function listActive(slot?: string) {
  const key = cacheKeys.ads(slot ?? "all");
  const cached = await cacheGet<AdUnitDTO[]>(key);
  if (cached) return cached;

  const filter = activeFilter() as Record<string, unknown>;
  if (slot) filter.placement = slot;
  const docs = await Advertisement.find(filter)
    .populate("imageId")
    .populate("desktopImageId")
    .populate("mobileImageId")
    .sort({ priority: -1, createdAt: -1 })
    .limit(20)
    .lean();

  const items = docs.map((d) =>
    toAdUnitDTO(
      d,
      d.imageId as unknown as Parameters<typeof toAdUnitDTO>[1],
      d.desktopImageId as unknown as Parameters<typeof toAdUnitDTO>[2],
      d.mobileImageId as unknown as Parameters<typeof toAdUnitDTO>[3],
    ),
  );
  await cacheSet(key, items, 300);
  return items;
}

export async function listAdmin(query: Record<string, unknown>) {
  const { page, pageSize, skip, limit } = parsePage(query);
  const filter: Record<string, unknown> = { deletedAt: null };
  if (query.status) filter.status = query.status;
  if (query.placement) filter.placement = query.placement;
  if (query.sponsor) filter.sponsor = { $regex: String(query.sponsor), $options: "i" };

  const [total, docs] = await Promise.all([
    Advertisement.countDocuments(filter),
    Advertisement.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
  ]);
  return {
    items: docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      sponsor: d.sponsor,
      placement: d.placement,
      targetUrl: d.targetUrl,
      startAt: d.startAt?.toISOString() ?? null,
      endAt: d.endAt?.toISOString() ?? null,
      priority: d.priority,
      status: d.status,
      stats: d.stats,
      label: d.label,
      createdAt: d.createdAt.toISOString(),
    })),
    total,
    page,
    pageSize,
  };
}

export interface AdInput {
  name: string;
  sponsor?: string;
  placement: AdPlacement;
  imageId?: string;
  mobileImageId?: string;
  desktopImageId?: string;
  targetUrl?: string;
  startAt?: string;
  endAt?: string;
  priority?: number;
  status?: AdStatus;
  trackingUrl?: string;
}

export async function createAd(input: AdInput, req: AuthRequest) {
  const doc = await Advertisement.create({
    ...input,
    startAt: input.startAt ? new Date(input.startAt) : null,
    endAt: input.endAt ? new Date(input.endAt) : null,
    createdBy: req.user?._id,
  });
  await audit(req, "create", "advertisement", String(doc._id), { name: doc.name });
  await invalidateAdCaches();
  return doc;
}

export async function updateAd(id: string, input: AdInput, req: AuthRequest) {
  const doc = await Advertisement.findById(id);
  if (!doc || doc.deletedAt) throw new NotFoundError("Advertisement");
  Object.assign(doc, {
    ...input,
    startAt: input.startAt ? new Date(input.startAt) : doc.startAt,
    endAt: input.endAt ? new Date(input.endAt) : doc.endAt,
  });
  await doc.save();
  await audit(req, "update", "advertisement", id);
  await invalidateAdCaches();
  return doc;
}

export async function deleteAd(id: string, req: AuthRequest) {
  const doc = await Advertisement.findById(id);
  if (!doc) throw new NotFoundError("Advertisement");
  doc.deletedAt = new Date();
  await doc.save();
  await audit(req, "delete", "advertisement", id);
  await invalidateAdCaches();
  return { ok: true };
}

/** Track an impression or click (Redis counters, aggregated later). */
export async function track(id: string, kind: "impression" | "click") {
  const field = kind === "impression" ? "stats.impressions" : "stats.clicks";
  await Advertisement.updateOne({ _id: id }, { $inc: { [field]: 1 } });
  return { ok: true };
}

async function invalidateAdCaches() {
  await cacheDelPattern("ads:*");
  await cacheDel("homepage");
}
