import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockVendorDetail,
  type VendorDetailDomain,
  type VendorDetailPermsDomain,
} from "@/entities/vendor";
import { recordService } from "../../services";

type UseRecordCreateVendorDetailParams = {
  vendorId: string;
};

const MOCK_PERMS: VendorDetailPermsDomain = {
  canUpdate: false,
  canViewItemDetail: false,
  canViewRecordDetail: false,
};

export function useRecordCreateVendorDetail({
  vendorId,
}: UseRecordCreateVendorDetailParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery({
    queryKey: [
      ...QUERY_KEYS.application.recordCreateVendorDetail,
      { vendorId },
    ],
    queryFn: useMock
      ? async () => ({ vendor: mockVendorDetail, perms: MOCK_PERMS })
      : async () => recordService.getCreateRecordVendorDetail(vendorId),
    enabled: !!vendorId,
  });

  return {
    vendor: (result.data?.vendor ?? null) as VendorDetailDomain | null,
    vendorPerms: (result.data?.perms ?? null) as VendorDetailPermsDomain | null,
    loading: result.isPending && !!vendorId,
    fetching: result.isFetching,
    error: result.error,
  };
}
