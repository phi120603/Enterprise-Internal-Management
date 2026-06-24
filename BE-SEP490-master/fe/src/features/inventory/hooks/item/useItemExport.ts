import { useQuery } from "@tanstack/react-query";
import { inventoryService } from "../../services";
import {
  mockItemExport,
  type ItemExportDomain,
  type ItemFilters,
} from "@/entities/item";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseItemExportParams = {
  query: TableQuery<ItemFilters>;
  options?: TableQueryOptions;
};

export function useItemExport({ query, options }: UseItemExportParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ItemExportDomain[]>({
    queryKey: [...QUERY_KEYS.inventory.itemExport, effectiveQuery],
    queryFn: useMock
      ? async () => mockItemExport
      : async () => inventoryService.getItemsExport(effectiveQuery),
    enabled: false,
  });

  return {
    exportItems: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
