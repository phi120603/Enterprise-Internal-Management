import { useMutation, useQueryClient } from "@tanstack/react-query";
import { hardGrnService } from "../../../services";
import { type ApproveApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type ApproveHardGrnVariables = {
  id: string;
  data: ApproveApplicationDto;
};

export function useApproveHardGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, ApproveHardGrnVariables>({
    mutationFn: ({ id, data }: ApproveHardGrnVariables) =>
      hardGrnService.approveHardGrn(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      const ik = QUERY_KEYS.inventory;
      queryClient.invalidateQueries({ queryKey: ak.hardGrnDetail });
      queryClient.invalidateQueries({ queryKey: ak.hardGrns });
      queryClient.invalidateQueries({ queryKey: ak.hardGrnCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.hardGrnUpdateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
      queryClient.invalidateQueries({ queryKey: ik.items });
    },
  });
}
