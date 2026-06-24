import { useQuery } from "@tanstack/react-query";
import { proposalService } from "../../services";
import {
  type ProposalExportDomain,
  type ProposalFilters,
  mockProposalExport,
} from "../../entities/proposal";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseProposalExportParams = {
  query: TableQuery<ProposalFilters>;
  options?: TableQueryOptions;
};

export function useProposalExport({ query, options }: UseProposalExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ProposalExportDomain[]>({
    queryKey: [...QUERY_KEYS.application.proposalExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockProposalExport
      : async () => proposalService.getProposalsExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportProposals: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
