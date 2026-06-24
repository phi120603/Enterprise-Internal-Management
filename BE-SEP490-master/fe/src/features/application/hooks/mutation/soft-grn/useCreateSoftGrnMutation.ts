import { useMutation, useQueryClient } from "@tanstack/react-query";
import { softGrnService } from "../../../services";
import { type SoftGrnFormData } from "../../../entities/soft-grn";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateSoftGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, SoftGrnFormData>({
    mutationFn: (data: SoftGrnFormData) => softGrnService.createSoftGrn(data),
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
      ]);
    },
  });
}
