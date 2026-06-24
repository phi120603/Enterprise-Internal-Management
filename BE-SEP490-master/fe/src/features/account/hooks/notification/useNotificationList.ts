import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { APP_CONFIG } from "@/data/config/app.config";
import {
  type NotificationTableDomain,
  mockNotificationTable,
} from "../../entities/notification";
import { accountService } from "../../services";

export function useNotificationList() {
  const useMock = APP_CONFIG.features.useMock;

  const queryResult = useQuery<NotificationTableDomain[]>({
    queryKey: QUERY_KEYS.account.notifications,
    queryFn: useMock
      ? async () => mockNotificationTable
      : async () => accountService.getUnreadNotifications(),
    refetchInterval: APP_CONFIG.api.notificationPollingIntervalMs,
  });

  const sorted = (queryResult.data ?? [])
    .slice()
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  const notifications = sorted.slice(
    0,
    APP_CONFIG.api.notificationDropdownMaxItems,
  );
  const unreadCount = sorted.filter((n) => !n.isRead).length;

  return {
    notifications,
    unreadCount,
    loading: queryResult.isPending,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
