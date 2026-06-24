import { apiClient, withGlobalForbiddenHandling } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type OutboundNoteTableDtoResponse,
  type OutboundNoteDetailDtoResponse,
  type OutboundNoteUpdateContextDtoResponse,
  type OutboundNoteTableResponseDomain,
  type OutboundNoteDetailResponseDomain,
  type OutboundNoteCreateContextDtoResponse,
  type OutboundNoteCreateContextDomain,
  type OutboundNoteUpdateContextDomain,
  type OutboundNoteBaseFilters,
  type OutboundNoteFormData,
  type OutboundNoteUpdateDto,
  mapOutboundNoteTableDtoResponseToDomain,
  mapOutboundNoteDetailDtoResponseToDomain,
  mapOutboundNoteCreateContextDtoToDomain,
  mapOutboundNoteUpdateContextDtoToDomain,
  mapOutboundNoteFormDataToCreateDto,
} from "../entities/outbound-note";
import {
  type ApproveApplicationDto,
  type RejectApplicationDto,
} from "../entities/application";
import { buildOutboundNoteQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const outboundNoteService = {
  async getOutboundNotes(
    params?: TableQuery<OutboundNoteBaseFilters>,
  ): Promise<OutboundNoteTableResponseDomain> {
    const res = await apiClient.get<OutboundNoteTableDtoResponse>(
      API_ROUTES.application.outboundNotes,
      withGlobalForbiddenHandling({
        params: buildOutboundNoteQuery(params ?? {}),
      }),
    );
    return mapOutboundNoteTableDtoResponseToDomain(res.data);
  },

  async getOutboundNoteById(
    id: string,
  ): Promise<OutboundNoteDetailResponseDomain> {
    const res = await apiClient.get<OutboundNoteDetailDtoResponse>(
      API_ROUTES.application.outboundNoteDetail(id),
      withGlobalForbiddenHandling(),
    );
    return mapOutboundNoteDetailDtoResponseToDomain(res.data);
  },

  async getOutboundNoteByApplicationId(
    applicationId: string,
  ): Promise<OutboundNoteDetailResponseDomain> {
    const res = await apiClient.get<OutboundNoteDetailDtoResponse>(
      API_ROUTES.application.outboundNoteDetailByApplicationId(applicationId),
      withGlobalForbiddenHandling(),
    );
    return mapOutboundNoteDetailDtoResponseToDomain(res.data);
  },

  async getOutboundNoteCreateContext(): Promise<OutboundNoteCreateContextDomain> {
    const res = await apiClient.get<OutboundNoteCreateContextDtoResponse>(
      API_ROUTES.application.createOutboundNote,
      withGlobalForbiddenHandling(),
    );

    return mapOutboundNoteCreateContextDtoToDomain(res.data);
  },

  async getOutboundNoteUpdateContext(
    id: string,
  ): Promise<OutboundNoteUpdateContextDomain> {
    const res = await apiClient.get<OutboundNoteUpdateContextDtoResponse>(
      API_ROUTES.application.updateOutboundNote(id),
      withGlobalForbiddenHandling(),
    );

    return mapOutboundNoteUpdateContextDtoToDomain(res.data);
  },

  async createOutboundNote(
    data: OutboundNoteFormData,
  ): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.application.createOutboundNote,
      mapOutboundNoteFormDataToCreateDto(data),
    );
    const rawId = res.data?.id;
    return { id: rawId != null ? String(rawId) : "" };
  },

  async updateOutboundNote(
    id: string,
    data: OutboundNoteUpdateDto,
  ): Promise<{ id: string }> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.updateOutboundNote(id),
      data,
    );

    return { id: res.data.id };
  },

  async approveOutboundNote(
    id: string,
    data: ApproveApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.approveOutboundNote(id),
      data,
    );

    return res.data.id;
  },

  async rejectOutboundNote(
    id: string,
    data: RejectApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.rejectOutboundNote(id),
      data,
    );

    return res.data.id;
  },
};
