import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { systemService } from "@/features/system/services";
import {
  mockDepartmentTable,
  type DepartmentFilters,
  type DepartmentTableResponseDomain,
} from "@/entities/department";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

const MOCK_RESPONSE: DepartmentTableResponseDomain = {
  departmentList: mockDepartmentTable,
  perms: {
    canViewOnlyOwnDepartment: false,
    ownDepartmentId: null,
    canViewDetail: true,
    canCreate: true,
  },
};

type UseDepartmentListParams = {
  query?: TableQuery<DepartmentFilters>;
  options?: TableQueryOptions;
};

export function useDepartmentList({
  query = {},
  options,
}: UseDepartmentListParams = {}) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<DepartmentTableResponseDomain>({
    queryKey: [...QUERY_KEYS.system.departments, effectiveQuery],

    queryFn: useMock
      ? async () => MOCK_RESPONSE
      : async () => systemService.getDepartments(effectiveQuery),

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
