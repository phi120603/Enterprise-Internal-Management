import { useQuery } from "@tanstack/react-query";
import { recordService } from "../../services";
import {
  mockRecordDetailResponse,
  type RecordDetailResponseDomain,
} from "../../entities/record";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UseRecordDetailLookupBy = "id" | "applicationId";

export function useRecordDetail(
  id?: string,
  lookupBy: UseRecordDetailLookupBy = "id",
) {
  const useMock = APP_CONFIG.features.useMock;

  const queryResult = useQuery<RecordDetailResponseDomain | null>({
    queryKey: [...QUERY_KEYS.application.recordDetail, id, lookupBy],

    queryFn: id
      ? useMock
        ? async () => mockRecordDetailResponse
        : async () =>
            lookupBy === "applicationId"
              ? recordService.getRecordByApplicationId(id)
              : recordService.getRecordById(id)
      : async () => null,

    enabled: Boolean(id),
  });

  return {
    response: queryResult.data ?? null,
    record: queryResult.data?.record ?? null,
    loading: queryResult.isPending,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
