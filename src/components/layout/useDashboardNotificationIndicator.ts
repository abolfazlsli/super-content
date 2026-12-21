import { useEffect, useState } from "react";
import type { UserInfo } from "../../store/user-store/type";
import {
  getDashboardNotificationIds,
  hasUnreadDashboardNotifications,
  subscribeToDashboardNotifications,
} from "../../services/dashboard-notifications";

export const useDashboardNotificationIndicator = (
  role?: UserInfo["role"],
) => {
  const [hasUnread, setHasUnread] = useState(false);

  useEffect(() => {
    if (!role) {
      setHasUnread(false);
      return;
    }

    let ignore = false;

    const refresh = async () => {
      try {
        const ids = await getDashboardNotificationIds(role);
        if (!ignore) {
          setHasUnread(hasUnreadDashboardNotifications(role, ids));
        }
      } catch {
        if (!ignore) setHasUnread(false);
      }
    };

    void refresh();
    const intervalId = window.setInterval(refresh, 30000);
    const unsubscribe = subscribeToDashboardNotifications(() => {
      void refresh();
    });

    return () => {
      ignore = true;
      window.clearInterval(intervalId);
      unsubscribe();
    };
  }, [role]);

  return hasUnread;
};
