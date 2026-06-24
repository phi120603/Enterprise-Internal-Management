import { useQuery } from "@tanstack/react-query";
import { vendorService } from "@/features/system/services/vendor";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockVendorDetail,
  type VendorDetailResponseDomain,
} from "@/entities/vendor";

type UseVendorDetailParams = {
  id: string;
};

const MOCK: VendorDetailResponseDomain = {
  vendor: mockVendorDetail,
  perms: {
    canUpdate: true,
    canViewItemDetail: true,
    canViewRecordDetail: true,
  },
};

export function useVendorDetail({ id }: UseVendorDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<VendorDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.vendor.vendorDetail, { id }],

    queryFn: useMock
      ? async () => MOCK
      : async () => vendorService.getVendorById(id),

    enabled: !!id,
  });

  return {
    vendor: result.data?.vendor ?? null,
    perms: result.data?.perms ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
