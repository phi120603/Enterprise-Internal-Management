import { useQuery } from "@tanstack/react-query";
import { phaseService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import {
  mockPhaseDetail,
  type PhaseDetailResponseDomain,
} from "../../entities/phase";

type UsePhaseDetailParams = {
  id: string;
  enabled?: boolean;
};

export function usePhaseDetail({ id, enabled = true }: UsePhaseDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<PhaseDetailResponseDomain>({
    queryKey: ["phaseDetail", { id }],

    queryFn: useMock
      ? async () => ({ phase: mockPhaseDetail })
      : async () => phaseService.getPhaseById(id),

    enabled: !!id && enabled,
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
