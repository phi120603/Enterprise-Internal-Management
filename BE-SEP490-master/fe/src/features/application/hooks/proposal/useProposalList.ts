import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { proposalService } from "../../services";
import {
  mockProposalTableResponse,
  type ProposalFilters,
  type ProposalTableResponseDomain,
} from "../../entities/proposal";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseProposalListParams = {
  query: TableQuery<ProposalFilters>;
  options?: TableQueryOptions;
};

export function useProposalList({ query, options }: UseProposalListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<ProposalTableResponseDomain>({
    queryKey: [...QUERY_KEYS.application.proposals, effectiveQuery],

    queryFn: useMock
      ? async () => mockProposalTableResponse
      : async () => proposalService.getProposals(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    response: queryResult.data ?? null,
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
