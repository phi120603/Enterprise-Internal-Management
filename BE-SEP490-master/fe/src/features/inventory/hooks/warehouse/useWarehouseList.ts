import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { inventoryService } from "../../services";
import {
  mockWarehouseTable,
  type WarehouseFilters,
  type WarehouseTableResponseDomain,
} from "@/entities/warehouse";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseWarehouseListParams = {
  query: TableQuery<WarehouseFilters>;
  options?: TableQueryOptions;
};

export function useWarehouseList({ query, options }: UseWarehouseListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<WarehouseTableResponseDomain>({
    queryKey: [...QUERY_KEYS.inventory.warehouses, effectiveQuery],
    queryFn: useMock
      ? async () => ({
          page: {
            items: mockWarehouseTable,
            total: mockWarehouseTable.length,
          },
          perms: {
            canViewDetail: false,
            canCreate: false,
          },
        })
      : async () => inventoryService.getWarehouses(effectiveQuery),
    placeholderData: keepPreviousData,
  });

  const response = queryResult.data ?? null;

  return {
    response,
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
