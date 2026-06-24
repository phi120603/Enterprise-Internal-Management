import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type VendorCreateContextDomain } from "@/entities/vendor";
import { vendorService } from "@/features/system/services/vendor";

const MOCK: VendorCreateContextDomain = {} as VendorCreateContextDomain;

export function useVendorCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<VendorCreateContextDomain>({
    queryKey: QUERY_KEYS.vendor.vendorCreateContext,

    queryFn: useMock
      ? async () => MOCK
      : async () => vendorService.getVendorCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
