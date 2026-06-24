import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { inventoryService } from "../../services";
import {
  mockItemTable,
  type ItemFilters,
  type ItemTableResponseDomain,
} from "@/entities/item";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseItemListParams = {
  query: TableQuery<ItemFilters>;
  options?: TableQueryOptions;
};

export function useItemList({ query, options }: UseItemListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const getMockItems = async () => {
    const { filters } = effectiveQuery;
    const categoryFilter = filters?.itemCategory;

    return mockItemTable.filter((item) => {
      if (categoryFilter && item.itemCategory !== categoryFilter) {
        return false;
      }

      return true;
    });
  };

  const queryResult = useQuery<ItemTableResponseDomain>({
    queryKey: [...QUERY_KEYS.inventory.items, effectiveQuery],
    queryFn: useMock
      ? async () => {
          const rows = await getMockItems();
          return {
            page: { items: rows, total: rows.length },
            perms: { canViewDetail: false },
          };
        }
      : async () => inventoryService.getItems(effectiveQuery),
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
