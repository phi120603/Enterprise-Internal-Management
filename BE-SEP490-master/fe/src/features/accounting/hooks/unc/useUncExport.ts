import { useQuery } from "@tanstack/react-query";
import { accountingService } from "../../services";
import {
  type UncExportDomain,
  type UncFilters,
  mockUncExport,
} from "../../entities/unc";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseUncExportParams = {
  query: TableQuery<UncFilters>;
  options?: TableQueryOptions;
};

export function useUncExport({ query, options }: UseUncExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<UncExportDomain[]>({
    queryKey: [...QUERY_KEYS.accounting.uncExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockUncExport
      : async () => accountingService.getUncsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportUncs: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
