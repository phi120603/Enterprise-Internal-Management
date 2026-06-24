import { useQuery } from "@tanstack/react-query";
import { recordService } from "../../services";
import {
  type RecordExportDomain,
  type RecordFilters,
  mockRecordExport,
} from "../../entities/record";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { type TableQueryOptions } from "@/types";

type UseRecordExportParams = {
  query: TableQuery<RecordFilters>;
  options?: TableQueryOptions;
};

export function useRecordExport(_params: UseRecordExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const queryResult = useQuery<RecordExportDomain[]>({
    queryKey: [...QUERY_KEYS.application.recordExport],

    queryFn: useMock
      ? async () => mockRecordExport
      : async () => recordService.getRecordsExport(),

    enabled: false,
  });

  return {
    exportRecords: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
