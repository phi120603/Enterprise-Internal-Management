import { apiClient, withGlobalForbiddenHandling } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type QcTableDtoResponse,
  type QcDetailDtoResponse,
  type QcCreateContextDtoResponse,
  type QcUpdateContextDtoResponse,
  type QcCreateContextDomain,
  type QcUpdateContextDomain,
  type QcTableResponseDomain,
  type QcDetailResponseDomain,
  type QcBaseFilters,
  type QcCreateDto,
  type QcUpdateDto,
  mapQcCreateContextDtoToDomain,
  mapQcUpdateContextDtoToDomain,
  mapQcTableDtoResponseToDomain,
  mapQcDetailDtoResponseToDomain,
} from "../entities/qc";
import {
  type ApproveApplicationDto,
  type RejectApplicationDto,
} from "../entities/application";
import { buildQcQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const qcService = {
  async getQcCreateContext(): Promise<QcCreateContextDomain> {
    const res = await apiClient.get<QcCreateContextDtoResponse>(
      API_ROUTES.application.createQc,
    );

    return mapQcCreateContextDtoToDomain(res.data);
  },

  async getQcUpdateContext(id: string): Promise<QcUpdateContextDomain> {
    const res = await apiClient.get<QcUpdateContextDtoResponse>(
      API_ROUTES.application.updateQc(id),
    );

    return mapQcUpdateContextDtoToDomain(res.data);
  },

  async getQcs(
    params?: TableQuery<QcBaseFilters>,
  ): Promise<QcTableResponseDomain> {
    const res = await apiClient.get<QcTableDtoResponse>(
      API_ROUTES.application.qcs,
      withGlobalForbiddenHandling({
        params: buildQcQuery(params ?? {}),
      }),
    );
    return mapQcTableDtoResponseToDomain(res.data);
  },

  async getQcById(id: string): Promise<QcDetailResponseDomain> {
    const res = await apiClient.get<QcDetailDtoResponse>(
      API_ROUTES.application.qcDetail(id),
    );
    return mapQcDetailDtoResponseToDomain(res.data);
  },

  async getQcByApplicationId(
    applicationId: string,
  ): Promise<QcDetailResponseDomain> {
    const res = await apiClient.get<QcDetailDtoResponse>(
      API_ROUTES.application.qcDetailByApplicationId(applicationId),
    );
    return mapQcDetailDtoResponseToDomain(res.data);
  },

  async getCreateOutboundNoteFormQcDetail(
    id: string,
  ): Promise<QcDetailResponseDomain> {
    const res = await apiClient.get<QcDetailDtoResponse>(
      API_ROUTES.application.createOutboundNoteFormQcDetail(id),
      withGlobalForbiddenHandling(),
    );

    return mapQcDetailDtoResponseToDomain(res.data);
  },

  async getUpdateOutboundNoteFormQcDetail(
    id: string,
  ): Promise<QcDetailResponseDomain> {
    const res = await apiClient.get<QcDetailDtoResponse>(
      API_ROUTES.application.updateOutboundNoteFormQcDetail(id),
      withGlobalForbiddenHandling(),
    );

    return mapQcDetailDtoResponseToDomain(res.data);
  },

  async createQc(data: QcCreateDto): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.application.createQc,
      data,
    );
    return { id: res.data.id };
  },

  async updateQc(id: string, data: QcUpdateDto): Promise<{ id: string }> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.updateQc(id),
      data,
    );

    return { id: res.data.id };
  },

  async approveQc(id: string, data: ApproveApplicationDto): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.approveQc(id),
      data,
    );

    return res.data.id;
  },

  async rejectQc(id: string, data: RejectApplicationDto): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.rejectQc(id),
      data,
    );

    return res.data.id;
  },
};
