import type { UserInfo } from "../store/user-store/type";
import type { ContentEntry } from "./contents";
import { getMyEntries } from "./fields";
import { getMyRoleRequest } from "./users";

const READ_KEY = "dashboard-read-notifications-v1";
const UPDATE_EVENT = "dashboard-notifications-updated";

type ReadMap = Record<string, string[]>;

const getReadMap = (): ReadMap => {
  if (typeof window === "undefined") return {};

  try {
    return JSON.parse(localStorage.getItem(READ_KEY) ?? "{}") as ReadMap;
  } catch {
    return {};
  }
};

const emitUpdate = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(UPDATE_EVENT));
  }
};

export const getDashboardNotificationIds = async (
  role: UserInfo["role"],
) => {
  const ids: string[] = [];

  const roleRes = await getMyRoleRequest();
  if (roleRes.sucsess && roleRes.data.data.result) {
    ids.push(`role-${roleRes.data.data.result.id}`);
  }

  if (role === "managers") {
    const [active, rejected] = await Promise.all([
      getMyEntries({ offset: 0, size: 10 }, "active"),
      getMyEntries({ offset: 0, size: 10 }, "disactive"),
    ]);

    if (active.sucsess) {
      ids.push(...(active.data.data.result as ContentEntry[]).map((entry) => `entry-${entry.id}`));
    }
    if (rejected.sucsess) {
      ids.push(...(rejected.data.data.result as ContentEntry[]).map((entry) => `entry-${entry.id}`));
    }
  }

  return Array.from(new Set(ids));
};

export const hasUnreadDashboardNotifications = (
  role: UserInfo["role"],
  ids: string[],
) => {
  const readIds = new Set(getReadMap()[role] ?? []);
  return ids.some((id) => !readIds.has(id));
};

export const markDashboardNotificationsRead = (
  role: UserInfo["role"],
  ids: string[],
) => {
  if (typeof window === "undefined") return;

  const readMap = getReadMap();
  readMap[role] = Array.from(new Set([...(readMap[role] ?? []), ...ids]));
  localStorage.setItem(READ_KEY, JSON.stringify(readMap));
  emitUpdate();
};

export const subscribeToDashboardNotifications = (listener: () => void) => {
  if (typeof window === "undefined") return () => undefined;

  window.addEventListener(UPDATE_EVENT, listener);
  window.addEventListener("storage", listener);

  return () => {
    window.removeEventListener(UPDATE_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
};
