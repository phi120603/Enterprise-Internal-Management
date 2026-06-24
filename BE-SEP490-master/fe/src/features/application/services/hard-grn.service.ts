import { apiClient, withGlobalForbiddenHandling } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type HardGrnCreateContextDtoResponse,
  type HardGrnUpdateContextDtoResponse,
  type HardGrnCreateContextDomain,
  type HardGrnUpdateContextDomain,
  type HardGrnTableDtoResponse,
  type HardGrnDetailDtoResponse,
  type HardGrnTableResponseDomain,
  type HardGrnDetailResponseDomain,
  type HardGrnBaseFilters,
  type HardGrnCreateDto,
  type HardGrnUpdateDto,
  mapHardGrnCreateContextDtoToDomain,
  mapHardGrnUpdateContextDtoToDomain,
  mapHardGrnTableDtoResponseToDomain,
  mapHardGrnDetailDtoResponseToDomain,
} from "../entities/hard-grn";
import {
  type ApproveApplicationDto,
  type RejectApplicationDto,
} from "../entities/application";
import { buildHardGrnQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const hardGrnService = {
  async getHardGrnCreateContext(): Promise<HardGrnCreateContextDomain> {
    const res = await apiClient.get<HardGrnCreateContextDtoResponse>(
      API_ROUTES.application.createHardGrn,
    );

    return mapHardGrnCreateContextDtoToDomain(res.data);
  },

  async getHardGrnUpdateContext(
    id: string,
  ): Promise<HardGrnUpdateContextDomain> {
    const res = await apiClient.get<HardGrnUpdateContextDtoResponse>(
      API_ROUTES.application.updateHardGrn(id),
    );

    return mapHardGrnUpdateContextDtoToDomain(res.data);
  },

  async getHardGrns(
    params?: TableQuery<HardGrnBaseFilters>,
  ): Promise<HardGrnTableResponseDomain> {
    const res = await apiClient.get<HardGrnTableDtoResponse>(
      API_ROUTES.application.hardGrns,
      withGlobalForbiddenHandling({
        params: buildHardGrnQuery(params ?? {}),
      }),
    );
    return mapHardGrnTableDtoResponseToDomain(res.data);
  },

  async getHardGrnById(id: string): Promise<HardGrnDetailResponseDomain> {
    const res = await apiClient.get<HardGrnDetailDtoResponse>(
      API_ROUTES.application.hardGrnDetail(id),
      withGlobalForbiddenHandling(),
    );
    return mapHardGrnDetailDtoResponseToDomain(res.data);
  },

  async getOutboundNoteFormHardGrnDetail(
    id: string,
  ): Promise<HardGrnDetailResponseDomain> {
    const res = await apiClient.get<HardGrnDetailDtoResponse>(
      API_ROUTES.application.createOutboundNoteFormHardGrnDetail(id),
    );
    return mapHardGrnDetailDtoResponseToDomain(res.data);
  },

  async getUpdateOutboundNoteFormHardGrnDetail(
    id: string,
  ): Promise<HardGrnDetailResponseDomain> {
    const res = await apiClient.get<HardGrnDetailDtoResponse>(
      API_ROUTES.application.updateOutboundNoteFormHardGrnDetail(id),
    );
    return mapHardGrnDetailDtoResponseToDomain(res.data);
  },

  async getHardGrnByApplicationId(
    applicationId: string,
  ): Promise<HardGrnDetailResponseDomain> {
    const res = await apiClient.get<HardGrnDetailDtoResponse>(
      API_ROUTES.application.hardGrnDetailByApplicationId(applicationId),
      withGlobalForbiddenHandling(),
    );
    return mapHardGrnDetailDtoResponseToDomain(res.data);
  },

  async createHardGrn(data: HardGrnCreateDto): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.application.createHardGrn,
      data,
    );
    const rawId = res.data?.id;
    return { id: rawId != null ? String(rawId) : "" };
  },

  async updateHardGrn(
    id: string,
    data: HardGrnUpdateDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.updateHardGrn(id),
      data,
    );

    return { id: res.data.id };
  },

  async approveHardGrn(
    id: string,
    data: ApproveApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.approveHardGrn(id),
      data,
    );

    return res.data.id;
  },

  async rejectHardGrn(id: string, data: RejectApplicationDto): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.rejectHardGrn(id),
      data,
    );

    return res.data.id;
  },
};
