import { useQuery } from "@tanstack/react-query";
import { accountingService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { mockUncDetail, type UncDetailDomain } from "../../entities/unc";

type UseUncParams = {
  id: string;
};

export function useUncDetail({ id }: UseUncParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<UncDetailDomain>({
    queryKey: [...QUERY_KEYS.accounting.uncDetail, { id }],

    queryFn: useMock
      ? async () => mockUncDetail // Just return the first unc for mock
      : async () => accountingService.getUncById(id),

    enabled: !!id,
  });

  return {
    unc: (result.data as UncDetailDomain) ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
