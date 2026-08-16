import mongoose from "mongoose";

export interface AuditLogDoc {
  _id: mongoose.Types.ObjectId;
  user?: mongoose.Types.ObjectId | null;
  userName?: string;
  action: string;
  resource: string;
  resourceId?: string;
  metadata?: Record<string, unknown>;
  ip?: string;
  userAgent?: string;
  createdAt: Date;
}

const auditLogSchema = new mongoose.Schema<AuditLogDoc>(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    userName: { type: String },
    action: { type: String, required: true, index: true },
    resource: { type: String, required: true, index: true },
    resourceId: { type: String },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
    ip: { type: String },
    userAgent: { type: String },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

auditLogSchema.index({ createdAt: -1 });
auditLogSchema.index({ resource: 1, resourceId: 1 });

export const AuditLog = (mongoose.models["AuditLog"] as mongoose.Model<AuditLogDoc>) ?? mongoose.model<AuditLogDoc>("AuditLog", auditLogSchema);

/** Record an audit entry (fire-and-forget, never throws). */
export async function audit(req: { user?: { _id?: unknown; name?: string } | null; ip?: string; get?: (h: string) => string | undefined }, action: string, resource: string, resourceId?: string, metadata?: Record<string, unknown>): Promise<void> {
  try {
    await AuditLog.create({
      user: req.user?._id ?? null,
      userName: req.user?.name ?? "system",
      action,
      resource,
      resourceId,
      metadata,
      ip: req.ip,
      userAgent: req.get?.("user-agent")?.slice(0, 300),
    });
  } catch {
    /* audit is best-effort */
  }
}
