import { Types } from "mongoose";
import { Notification, type NotificationType } from "../../models/notification";
import { User } from "../../models/user";

interface LocalizedText {
  en: string;
  km: string;
}

/** Create a notification for a specific user. */
export async function notifyUser(
  userId: string,
  type: NotificationType,
  title: LocalizedText,
  message: LocalizedText,
  resource?: string,
  resourceId?: string,
): Promise<void> {
  await Notification.create({ user: new Types.ObjectId(userId), type, title, message, resource, resourceId });
}

/** Notify all admins/editors with a permission (broadcast). */
export async function notifyToAdmins(
  type: NotificationType,
  title: LocalizedText,
  message: LocalizedText,
  resource?: string,
  resourceId?: string,
  permission = "articles.review",
): Promise<void> {
  const users = await User.find({ status: "active", permissions: permission }).select("_id").lean();
  const docs = users.map((u) => ({
    user: u._id,
    type,
    title,
    message,
    resource,
    resourceId,
    read: false,
  }));
  if (docs.length > 0) await Notification.insertMany(docs);
}

/** Broadcast to every active user (e.g. publication events). */
export async function notifyBroadcast(type: NotificationType, title: LocalizedText, message: LocalizedText, resource?: string, resourceId?: string): Promise<void> {
  const users = await User.find({ status: "active" }).select("_id").lean();
  const docs = users.map((u) => ({
    user: u._id,
    type,
    title,
    message,
    resource,
    resourceId,
    read: false,
  }));
  if (docs.length > 0) await Notification.insertMany(docs);
}
