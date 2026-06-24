import { useQuery } from "@tanstack/react-query";
import { softGrnService } from "../../services";
import {
  type SoftGrnDetailResponseDomain,
  mockSoftGrnDetailResponse,
} from "../../entities/soft-grn";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UseSoftGrnDetailParams = {
  id: string;
  lookupBy?: "id" | "applicationId";
};

export function useSoftGrnDetail({
  id,
  lookupBy = "id",
}: UseSoftGrnDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<SoftGrnDetailResponseDomain | null>({
    queryKey: [...QUERY_KEYS.application.softGrnDetail, { id, lookupBy }],
    queryFn: useMock
      ? async () => mockSoftGrnDetailResponse
      : async () =>
          lookupBy === "applicationId"
            ? softGrnService.getSoftGrnByApplicationId(id)
            : softGrnService.getSoftGrnById(id),
    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    softGrn: result.data?.softGrn ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
