import { useMutation, useQueryClient } from "@tanstack/react-query";
import { accountingService } from "../../../services";
import { type UncFormData } from "../../../entities/unc";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateUncVariables = {
  id: string;
  data: UncFormData;
};

export function useUpdateUncMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateUncVariables>({
    mutationFn: ({ id, data }: UpdateUncVariables) =>
      accountingService.updateUnc(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.accounting.uncs }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.accounting.uncExport,
        }),
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.accounting.uncDetail, { id: variables.id }],
        }),
      ]);
    },
  });
}
