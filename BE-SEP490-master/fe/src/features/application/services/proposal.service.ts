import { apiClient, withGlobalForbiddenHandling } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type ProposalDetailDtoResponse,
  type ProposalDetailResponseDomain,
  type ProposalExportDomain,
  type ProposalFilters,
  type ProposalTableDtoResponse,
  mapProposalDetailDtoResponseToDomain,
  mapProposalExportDtoToDomain,
  mapProposalTableDtoResponseToDomain,
  type ProposalTableResponseDomain,
} from "../entities/proposal";
import {
  type ApproveApplicationDto,
  type RejectApplicationDto,
} from "../entities/application";
import { buildProposalQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const proposalService = {
  async getProposals(
    params?: TableQuery<ProposalFilters>,
  ): Promise<ProposalTableResponseDomain> {
    const res = await apiClient.get<ProposalTableDtoResponse>(
      API_ROUTES.application.proposals,
      withGlobalForbiddenHandling({
        params: buildProposalQuery(params ?? {}),
      }),
    );

    return mapProposalTableDtoResponseToDomain(res.data);
  },

  async getProposalsExport(
    params?: TableQuery<ProposalFilters>,
  ): Promise<ProposalExportDomain[]> {
    const res = await apiClient.get<ProposalTableDtoResponse>(
      API_ROUTES.application.proposals,
      {
        params: buildProposalQuery(params ?? {}),
      },
    );

    return res.data.proposalList.map(mapProposalExportDtoToDomain);
  },

  async getProposalById(id: string): Promise<ProposalDetailResponseDomain> {
    const res = await apiClient.get<ProposalDetailDtoResponse>(
      API_ROUTES.application.proposalDetail(id),
    );

    return mapProposalDetailDtoResponseToDomain(res.data);
  },

  async getProposalByApplicationId(
    applicationId: string,
  ): Promise<ProposalDetailResponseDomain> {
    const res = await apiClient.get<ProposalDetailDtoResponse>(
      API_ROUTES.application.proposalDetailByApplicationId(applicationId),
    );

    return mapProposalDetailDtoResponseToDomain(res.data);
  },

  async approveProposal(
    id: string,
    data: ApproveApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.approveProposal(id),
      data,
    );

    return res.data.id;
  },

  async rejectProposal(
    id: string,
    data: RejectApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.rejectProposal(id),
      data,
    );

    return res.data.id;
  },
};
