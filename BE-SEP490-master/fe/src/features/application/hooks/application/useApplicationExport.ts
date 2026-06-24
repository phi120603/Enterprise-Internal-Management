import { useQuery } from "@tanstack/react-query";
import { applicationService } from "../../services";
import {
  type ApplicationExportDomain,
  type ApplicationFilters,
  mockApplicationExport,
} from "../../entities/application";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseApplicationExportParams = {
  query: TableQuery<ApplicationFilters>;
  options?: TableQueryOptions;
};

export function useApplicationExport({
  query,
  options,
}: UseApplicationExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ApplicationExportDomain[]>({
    queryKey: [...QUERY_KEYS.application.applicationExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockApplicationExport
      : async () => applicationService.getApplicationsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportApplications: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
