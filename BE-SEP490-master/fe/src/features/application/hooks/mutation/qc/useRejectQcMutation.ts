import { useMutation, useQueryClient } from "@tanstack/react-query";
import { qcService } from "../../../services";
import { type RejectApplicationDto } from "../../../entities/application";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type RejectQcVariables = {
  id: string;
  data: RejectApplicationDto;
};

export function useRejectQcMutation() {
  const queryClient = useQueryClient();

  return useMutation<string, ApiError, RejectQcVariables>({
    mutationFn: ({ id, data }: RejectQcVariables) =>
      qcService.rejectQc(id, data),
    onSuccess: () => {
      const ak = QUERY_KEYS.application;
      queryClient.invalidateQueries({ queryKey: ak.qcDetail });
      queryClient.invalidateQueries({ queryKey: ak.qcs });
      queryClient.invalidateQueries({ queryKey: ak.qcCreateContext });
      queryClient.invalidateQueries({ queryKey: ak.qcUpdateContext });
      queryClient.invalidateQueries({ queryKey: ak.applications });
    },
  });
}
