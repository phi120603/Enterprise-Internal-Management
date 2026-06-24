import { useQuery } from "@tanstack/react-query";
import { vendorService } from "@/features/system/services/vendor";
import {
  type VendorExportDomain,
  type VendorFilters,
  mockVendorExport,
} from "@/entities/vendor";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseVendorExportParams = {
  query: TableQuery<VendorFilters>;
  options?: TableQueryOptions;
};

export function useVendorExport({ query, options }: UseVendorExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<VendorExportDomain[]>({
    queryKey: [...QUERY_KEYS.vendor.vendorExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockVendorExport
      : async () => vendorService.getVendorsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportVendors: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
