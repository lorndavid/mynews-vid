import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export interface RefreshTokenEntry {
  tokenHash: string;
  expiresAt: Date;
}

export interface UserDoc {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  permissions: string[];
  status: "active" | "inactive";
  avatarSeed?: string;
  lastLoginAt?: Date;
  refreshTokens: RefreshTokenEntry[];
  emailVerified: boolean;
  /** Per-user UI preferences (e.g. admin dashboard language). */
  preferences: { language: "km" | "en" };
  createdAt: Date;
  updatedAt: Date;
}

const refreshTokenSchema = new mongoose.Schema<RefreshTokenEntry>(
  {
    tokenHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema<UserDoc>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, required: true, default: "WRITER", index: true },
    permissions: { type: [String], default: [] },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    avatarSeed: { type: String },
    lastLoginAt: { type: Date },
    refreshTokens: { type: [refreshTokenSchema], default: [] },
    emailVerified: { type: Boolean, default: false },
    preferences: { type: { language: { type: String, enum: ["km", "en"], default: "en" } }, default: { language: "en" } },
  },
  { timestamps: true },
);

userSchema.index({ role: 1 });

export const User = (mongoose.models["User"] as mongoose.Model<UserDoc>) ?? mongoose.model<UserDoc>("User", userSchema);

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
