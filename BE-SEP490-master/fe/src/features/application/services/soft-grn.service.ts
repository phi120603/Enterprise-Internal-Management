import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type SoftGrnCreateContextDomain,
  type SoftGrnCreateContextDtoResponse,
  type SoftGrnUpdateContextDomain,
  type SoftGrnUpdateContextDtoResponse,
  type SoftGrnTableResponseDomain,
  type SoftGrnDetailResponseDomain,
  type SoftGrnFilters,
  type SoftGrnFormData,
  type SoftGrnTableDtoResponse,
  type SoftGrnDetailDtoResponse,
  mapSoftGrnCreateContextDtoToDomain,
  mapSoftGrnUpdateContextDtoToDomain,
  mapSoftGrnTableDtoResponseToDomain,
  mapSoftGrnDetailDtoResponseToDomain,
  mapSoftGrnFormDataToCreateDto,
  mapSoftGrnFormDataToUpdateDto,
} from "../entities/soft-grn";
import {
  type SketchDetailDtoResponse,
  type SketchDetailResponseDomain,
  mapSketchDetailResponseDtoToDomain,
} from "@/entities/sketch";
import {
  type ApproveApplicationDto,
  type RejectApplicationDto,
} from "../entities/application";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildSoftGrnQuery } from "./query";

export const softGrnService = {
  async getSoftGrnCreateContext(): Promise<SoftGrnCreateContextDomain> {
    const res = await apiClient.get<SoftGrnCreateContextDtoResponse>(
      API_ROUTES.application.createSoftGrn,
    );

    return mapSoftGrnCreateContextDtoToDomain(res.data);
  },

  async getSoftGrnUpdateContext(
    id: string,
  ): Promise<SoftGrnUpdateContextDomain> {
    const res = await apiClient.get<SoftGrnUpdateContextDtoResponse>(
      API_ROUTES.application.updateSoftGrn(id),
    );

    return mapSoftGrnUpdateContextDtoToDomain(res.data);
  },

  async getSoftGrns(
    params?: TableQuery<SoftGrnFilters>,
  ): Promise<SoftGrnTableResponseDomain> {
    const res = await apiClient.get<SoftGrnTableDtoResponse>(
      API_ROUTES.application.softGrns,
      {
        params: buildSoftGrnQuery(params ?? {}),
      },
    );

    return mapSoftGrnTableDtoResponseToDomain(res.data);
  },

  async getSoftGrnById(id: string): Promise<SoftGrnDetailResponseDomain> {
    const res = await apiClient.get<SoftGrnDetailDtoResponse>(
      API_ROUTES.application.softGrnDetail(id),
    );

    return mapSoftGrnDetailDtoResponseToDomain(res.data);
  },

  async getCreateHardGrnSoftGrnDetail(
    id: string,
  ): Promise<SoftGrnDetailResponseDomain> {
    const res = await apiClient.get<SoftGrnDetailDtoResponse>(
      API_ROUTES.application.createHardGrnSoftGrnDetail(id),
    );
    return mapSoftGrnDetailDtoResponseToDomain(res.data);
  },

  async getCreateQcSoftGrnDetail(
    id: string,
  ): Promise<SoftGrnDetailResponseDomain> {
    const res = await apiClient.get<SoftGrnDetailDtoResponse>(
      API_ROUTES.application.createQcSoftGrnDetail(id),
    );
    return mapSoftGrnDetailDtoResponseToDomain(res.data);
  },

  async getCreateReplacementOrderSoftGrnDetail(
    id: string,
  ): Promise<SoftGrnDetailResponseDomain> {
    const res = await apiClient.get<SoftGrnDetailDtoResponse>(
      API_ROUTES.application.createReplacementOrderSoftGrnDetail(id),
    );
    return mapSoftGrnDetailDtoResponseToDomain(res.data);
  },

  async getSoftGrnByApplicationId(
    applicationId: string,
  ): Promise<SoftGrnDetailResponseDomain> {
    const res = await apiClient.get<SoftGrnDetailDtoResponse>(
      API_ROUTES.application.softGrnDetailByApplicationId(applicationId),
    );

    return mapSoftGrnDetailDtoResponseToDomain(res.data);
  },

  async getCreateSoftGrnSketchDetail(
    sketchId: string,
  ): Promise<SketchDetailResponseDomain> {
    const res = await apiClient.get<SketchDetailDtoResponse>(
      API_ROUTES.application.createSoftGrnFormSketchDetail(sketchId),
    );

    return mapSketchDetailResponseDtoToDomain(res.data);
  },

  async createSoftGrn(data: SoftGrnFormData): Promise<{ id: string }> {
    const dto = mapSoftGrnFormDataToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.application.createSoftGrn,
      dto,
    );

    return { id: res.data.id };
  },

  async updateSoftGrn(
    id: string,
    data: SoftGrnFormData,
  ): Promise<{ id: string }> {
    const dto = mapSoftGrnFormDataToUpdateDto(data);

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.updateSoftGrn(id),
      dto,
    );

    return { id: res.data.id };
  },

  async approveSoftGrn(
    id: string,
    data: ApproveApplicationDto,
  ): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.approveSoftGrn(id),
      data,
    );

    return res.data.id;
  },

  async rejectSoftGrn(id: string, data: RejectApplicationDto): Promise<string> {
    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.application.rejectSoftGrn(id),
      data,
    );

    return res.data.id;
  },
};
