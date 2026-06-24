import { useQuery } from "@tanstack/react-query";
import { systemService } from "../../services";
import {
  type UserExportDomain,
  type UserFilters,
  mockUserExport,
} from "@/entities/user";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseUserExportParams = {
  query: TableQuery<UserFilters>;
  options?: TableQueryOptions;
};

export function useUserExport({ query, options }: UseUserExportParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<UserExportDomain[]>({
    queryKey: [...QUERY_KEYS.system.userExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockUserExport
      : async () => systemService.getAllUsersExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportUsers: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
