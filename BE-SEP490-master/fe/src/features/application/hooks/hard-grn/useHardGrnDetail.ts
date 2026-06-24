import { useQuery } from "@tanstack/react-query";
import { hardGrnService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockHardGrnDetailResponse,
  type HardGrnDetailResponseDomain,
} from "../../entities/hard-grn";

type UseHardGrnDetailParams = {
  id: string;
  lookupBy?: "id" | "applicationId";
};

export function useHardGrnDetail({
  id,
  lookupBy = "id",
}: UseHardGrnDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<HardGrnDetailResponseDomain | null>({
    queryKey: [...QUERY_KEYS.application.hardGrnDetail, { id, lookupBy }],

    queryFn: useMock
      ? async () => mockHardGrnDetailResponse
      : async () =>
          lookupBy === "applicationId"
            ? hardGrnService.getHardGrnByApplicationId(id)
            : hardGrnService.getHardGrnById(id),

    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    hardGrn: result.data?.hardGrn ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
