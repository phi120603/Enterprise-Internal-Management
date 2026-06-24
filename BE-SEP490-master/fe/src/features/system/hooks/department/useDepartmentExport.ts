import { useQuery } from "@tanstack/react-query";
import { systemService } from "../../services";
import {
  type DepartmentExportDomain,
  type DepartmentFilters,
  mockDepartmentExport,
} from "@/entities/department";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseDepartmentExportParams = {
  query: TableQuery<DepartmentFilters>;
  options?: TableQueryOptions;
};

export function useDepartmentExport({
  query,
  options,
}: UseDepartmentExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<DepartmentExportDomain[]>({
    queryKey: [...QUERY_KEYS.system.departmentExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockDepartmentExport
      : async () => systemService.getDepartmentsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportDepartments: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
