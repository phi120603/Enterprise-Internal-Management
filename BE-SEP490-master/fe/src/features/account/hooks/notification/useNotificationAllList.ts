import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { APP_CONFIG } from "@/data/config/app.config";
import {
  type NotificationTableDomain,
  mockNotificationTable,
} from "../../entities/notification";
import { accountService } from "../../services";

export function useNotificationAllList() {
  const queryResult = useQuery<NotificationTableDomain[]>({
    queryKey: QUERY_KEYS.account.notificationsAll,
    queryFn: APP_CONFIG.features.useMock
      ? async () => mockNotificationTable
      : async () => accountService.getAllNotifications(),
    staleTime: 0,
  });

  return {
    notifications: queryResult.data ?? [],
    loading: queryResult.isPending,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
