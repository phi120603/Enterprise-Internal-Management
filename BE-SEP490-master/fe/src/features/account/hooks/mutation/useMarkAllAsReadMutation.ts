import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type ApiError } from "@/types";
import { accountService } from "../../services";

export function useMarkAllAsReadMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, void>({
    mutationFn: () => accountService.markAllAsRead(),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.account.notifications,
      });
    },
  });
}
