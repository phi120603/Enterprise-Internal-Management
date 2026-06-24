import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type ApiError } from "@/types";
import { type NotificationTableDomain } from "../../entities/notification";
import { accountService } from "../../services";

export function useMarkAsReadMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, string>({
    mutationFn: (id: string) => accountService.markAsRead(id),
    onMutate: (id: string) => {
      const markRead = (old: NotificationTableDomain[] | undefined) =>
        old?.map((n) => (n.id === id ? { ...n, isRead: true } : n));

      queryClient.setQueryData<NotificationTableDomain[]>(
        QUERY_KEYS.account.notifications,
        markRead,
      );
      queryClient.setQueryData<NotificationTableDomain[]>(
        QUERY_KEYS.account.notificationsAll,
        markRead,
      );
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.account.notifications,
      });
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.account.notificationsAll,
      });
    },
  });
}
