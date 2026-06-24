import { useQuery } from "@tanstack/react-query";
import { planService } from "../../services";
import {
  type PlanExportDomain,
  type PlanFilters,
  mockPlanExport,
} from "../../entities/plan";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UsePlanExportParams = {
  query: TableQuery<PlanFilters>;
  options?: TableQueryOptions;
};

export function usePlanExport({ query, options }: UsePlanExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<PlanExportDomain[]>({
    queryKey: [...QUERY_KEYS.planning.planExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockPlanExport
      : async () => planService.getPlansExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportPlans: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
