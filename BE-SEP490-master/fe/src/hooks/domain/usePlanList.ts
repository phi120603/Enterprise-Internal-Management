import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { planService } from "@/features/planning/services";
import {
  mockPlanTable,
  type PlanFilters,
  type PlanTableResponseDomain,
  type PlanSortField,
} from "@/features/planning/entities/plan";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UsePlanListParams = {
  query: TableQuery<PlanFilters, PlanSortField>;
  options?: TableQueryOptions;
};

export function usePlanList({ query, options }: UsePlanListParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<PlanTableResponseDomain>({
    queryKey: [...QUERY_KEYS.planning.plans, effectiveQuery],

    queryFn: useMock
      ? async () => ({ planList: mockPlanTable })
      : async () => planService.getPlans(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data ?? null,
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
