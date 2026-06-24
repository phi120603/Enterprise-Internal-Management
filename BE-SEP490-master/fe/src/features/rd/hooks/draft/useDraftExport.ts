import { useQuery } from "@tanstack/react-query";
import { rdService } from "../../services";
import {
  type DraftExportDomain,
  type DraftFilters,
  mockDraftExport,
} from "@/entities/draft";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseDraftExportParams = {
  query: TableQuery<DraftFilters>;
  options?: TableQueryOptions;
};

export function useDraftExport({ query, options }: UseDraftExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<DraftExportDomain[]>({
    queryKey: [...QUERY_KEYS.rd.draftExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockDraftExport
      : async () => rdService.getDraftsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportDrafts: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
