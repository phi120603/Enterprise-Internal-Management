import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { vendorService } from "@/features/system/services/vendor";
import {
  mockVendorTable,
  type VendorFilters,
  type VendorTableResponseDomain,
} from "@/entities/vendor";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseVendorListParams = {
  query: TableQuery<VendorFilters>;
  options?: TableQueryOptions;
};

const MOCK: VendorTableResponseDomain = {
  page: { items: mockVendorTable, total: mockVendorTable.length },
  perms: { canViewDetail: true, canCreate: true },
};

export function useVendorList({ query, options }: UseVendorListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<VendorTableResponseDomain>({
    queryKey: [...QUERY_KEYS.vendor.vendors, effectiveQuery],

    queryFn: useMock
      ? async () => MOCK
      : async () => vendorService.getVendors(effectiveQuery),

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
