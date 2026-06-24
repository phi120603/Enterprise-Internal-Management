import { useMutation, useQueryClient } from "@tanstack/react-query";
import { accountingService } from "../../../services";
import { type UncFormData } from "../../../entities/unc";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateUncMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UncFormData>({
    mutationFn: (data: UncFormData) => accountingService.createUnc(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.accounting.uncs }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.accounting.uncExport,
        }),
      ]);
    },
  });
}
