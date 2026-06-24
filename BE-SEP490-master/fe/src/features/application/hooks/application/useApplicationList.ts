import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { applicationService } from "../../services";
import {
  mockApplicationResponse,
  type ApplicationFilters,
  type ApplicationResponseDomain,
} from "../../entities/application";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseApplicationListParams = {
  query: TableQuery<ApplicationFilters>;
  options?: TableQueryOptions;
};

export function useApplicationList({
  query,
  options,
}: UseApplicationListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ApplicationResponseDomain>({
    queryKey: [...QUERY_KEYS.application.applications, effectiveQuery],

    queryFn: useMock
      ? async () => mockApplicationResponse
      : async () => applicationService.getApplications(effectiveQuery),

    placeholderData: keepPreviousData,
    /** Giảm refetch khi quay lại tab / remount — danh sách đơn ít thay đổi liên tục. */
    staleTime: 30_000,
    gcTime: 5 * 60_000,
  });

  return {
    response: queryResult.data ?? null,
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
