import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { systemService } from "../../services";
import {
  mockUserTable,
  type UserFilters,
  type UserTableDomain,
} from "@/entities/user";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseUserListParams = {
  query: TableQuery<UserFilters>;
  options?: TableQueryOptions;
};

export function useUserList({ query, options }: UseUserListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<UserTableDomain[]>({
    queryKey: [...QUERY_KEYS.system.users, effectiveQuery],

    queryFn: useMock
      ? async () => mockUserTable
      : async () => systemService.getAllUsers(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    users: (queryResult.data as UserTableDomain[]) ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
