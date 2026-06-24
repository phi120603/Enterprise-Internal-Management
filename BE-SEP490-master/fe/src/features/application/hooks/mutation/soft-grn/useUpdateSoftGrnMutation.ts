import { useMutation, useQueryClient } from "@tanstack/react-query";
import { softGrnService } from "../../../services";
import { type SoftGrnFormData } from "../../../entities/soft-grn";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateSoftGrnParams = {
  id: string;
  data: SoftGrnFormData;
};

export function useUpdateSoftGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateSoftGrnParams>({
    mutationFn: ({ id, data }) => softGrnService.updateSoftGrn(id, data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.softGrns,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.softGrnCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.softGrnUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.application.softGrnDetail,
        }),
      ]);
    },
  });
}
