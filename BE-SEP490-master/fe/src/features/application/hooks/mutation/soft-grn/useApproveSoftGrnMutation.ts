import { useMutation, useQueryClient } from "@tanstack/react-query";
import { softGrnService } from "../../../services";
import { type ApproveApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type ApproveSoftGrnVariables = {
  id: string;
  data: ApproveApplicationDto;
};

export function useApproveSoftGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, ApproveSoftGrnVariables>({
    mutationFn: ({ id, data }: ApproveSoftGrnVariables) =>
      softGrnService.approveSoftGrn(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.softGrnDetail });
      queryClient.invalidateQueries({ queryKey: ak.softGrns });
      queryClient.invalidateQueries({ queryKey: ak.softGrnCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.softGrnUpdateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
