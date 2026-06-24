import { useQuery } from "@tanstack/react-query";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type RecordCreateContextDomain } from "../../entities/record";
import { recordService } from "../../services";

const MOCK: RecordCreateContextDomain = {
  sketches: [],
  subcontractorVendors: [],
  supplierVendors: [],
  materialOutboundNotes: [],
  testMaterialOutboundNotes: [],
  canCreateForRawMaterial: true,
  canCreateForFinishedProduct: true,
};

export function useRecordCreateContext() {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<RecordCreateContextDomain>({
    queryKey: QUERY_KEYS.application.recordCreateContext,
    queryFn: useMock
      ? async () => MOCK
      : async () => recordService.getRecordCreateContext(),
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
