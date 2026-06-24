import { useMutation, useQueryClient } from "@tanstack/react-query";
import { softGrnService } from "../../../services";
import { type RejectApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type RejectSoftGrnVariables = {
  id: string;
  data: RejectApplicationDto;
};

export function useRejectSoftGrnMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, RejectSoftGrnVariables>({
    mutationFn: ({ id, data }: RejectSoftGrnVariables) =>
      softGrnService.rejectSoftGrn(id, data),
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
