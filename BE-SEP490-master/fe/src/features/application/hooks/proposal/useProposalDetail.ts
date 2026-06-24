import { useQuery } from "@tanstack/react-query";
import { proposalService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockProposalDetailResponse,
  mockProposalDetailStep1PendingResponse,
  mockProposalDetailStep2PendingResponse,
  mockProposalDetailAllApprovedResponse,
  mockProposalDetailRejectedResponse,
  type ProposalDetailResponseDomain,
} from "../../entities/proposal";

const MOCK_MAP: Record<string, ProposalDetailResponseDomain> = {
  "2": mockProposalDetailStep1PendingResponse,
  "3": mockProposalDetailStep2PendingResponse,
  "4": mockProposalDetailAllApprovedResponse,
  "5": mockProposalDetailRejectedResponse,
};

type UseProposalParams = {
  id: string;
  enabled?: boolean;
};

export function useProposalDetail({ id, enabled = true }: UseProposalParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<ProposalDetailResponseDomain>({
    queryKey: [...QUERY_KEYS.application.proposalDetail, { id }],

    queryFn: useMock
      ? async () => MOCK_MAP[id] ?? mockProposalDetailResponse
      : async () => proposalService.getProposalById(id),

    enabled: enabled && !!id,
  });

  return {
    response: result.data ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
