import { useQuery } from "@tanstack/react-query";
import { qcService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockQcDetailResponse,
  type QcDetailResponseDomain,
} from "../../entities/qc";

type UseQcDetailParams = {
  id: string;
  lookupBy?: "id" | "applicationId";
};

export function useQcDetail({ id, lookupBy = "id" }: UseQcDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<QcDetailResponseDomain | null>({
    queryKey: [...QUERY_KEYS.application.qcDetail, { id, lookupBy }],

    queryFn: useMock
      ? async () => mockQcDetailResponse
      : async () =>
          lookupBy === "applicationId"
            ? qcService.getQcByApplicationId(id)
            : qcService.getQcById(id),

    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    qc: result.data?.qc ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
