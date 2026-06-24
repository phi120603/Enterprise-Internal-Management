import { useMutation, useQueryClient } from "@tanstack/react-query";
import { hardGrnService } from "../../../services";
import { type RejectApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type RejectHardGrnVariables = {
  id: string;
  data: RejectApplicationDto;
};

export function useRejectHardGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, RejectHardGrnVariables>({
    mutationFn: ({ id, data }: RejectHardGrnVariables) =>
      hardGrnService.rejectHardGrn(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.hardGrnDetail });
      queryClient.invalidateQueries({ queryKey: ak.hardGrns });
      queryClient.invalidateQueries({ queryKey: ak.hardGrnCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.hardGrnUpdateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
