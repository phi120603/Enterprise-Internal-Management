import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockVendorDetail,
  type VendorUpdateContextDomain,
} from "@/entities/vendor";
import { vendorService } from "@/features/system/services/vendor";

type UseVendorUpdateContextParams = {
  id: string;
};

const MOCK: VendorUpdateContextDomain = {
  vendor: mockVendorDetail,
  canUpdateStatus: true,
  isPermittedToUpdateStatus: true,
  hasActiveRecords: false,
};

export function useVendorUpdateContext({ id }: UseVendorUpdateContextParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<VendorUpdateContextDomain>({
    queryKey: [...QUERY_KEYS.vendor.vendorUpdateContext, { id }],

    queryFn: useMock
      ? async () => MOCK
      : async () => vendorService.getVendorUpdateContext(id),

    enabled: !!id,
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
