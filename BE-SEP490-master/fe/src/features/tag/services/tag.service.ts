import { API_ROUTES } from "@/data/config/routing/api-routes";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { apiClient } from "@/lib/apiClient";
import {
  type FabricDetailResponseDomain,
  type FabricDetailDtoResponse,
  type FabricExportDomain,
  type FabricExportDto,
  type FabricFilters,
  type FabricFormData,
  type FabricTableResponseDomain,
  type FabricTableDtoResponse,
  type FabricBulkCreateDto,
  type FabricCreateContextDtoResponse,
  type FabricCreateContextDomain,
  type FabricUpdateContextDtoResponse,
  type FabricUpdateContextDomain,
  mapFabricDetailResponseDtoToDomain,
  mapFabricExportDtoToDomain,
  mapFabricFormToCreateDto,
  mapFabricFormToUpdateDto,
  mapFabricTableResponseDtoToDomain,
  mapFabricCreateContextDtoToDomain,
  mapFabricUpdateContextDtoToDomain,
} from "../entities/fabric";
import { buildFabricQuery } from "./query";

export const tagService = {
  async getFabrics(
    params?: TableQuery<FabricFilters>,
  ): Promise<FabricTableResponseDomain> {
    const res = await apiClient.get<FabricTableDtoResponse>(
      API_ROUTES.tag.fabrics,
      {
        params: buildFabricQuery(params ?? {}),
      },
    );

    return mapFabricTableResponseDtoToDomain(res.data);
  },

  async getFabricsExport(
    params?: TableQuery<FabricFilters>,
  ): Promise<FabricExportDomain[]> {
    const res = await apiClient.get<FabricExportDto[]>(API_ROUTES.tag.fabrics, {
      params: buildFabricQuery(params ?? {}),
    });

    return res.data.map(mapFabricExportDtoToDomain);
  },

  async getFabricById(id: string): Promise<FabricDetailResponseDomain> {
    const res = await apiClient.get<FabricDetailDtoResponse>(
      API_ROUTES.tag.fabricDetail(id),
    );

    return mapFabricDetailResponseDtoToDomain(res.data);
  },

  async getFabricCreateContext(): Promise<FabricCreateContextDomain> {
    const res = await apiClient.get<FabricCreateContextDtoResponse>(
      API_ROUTES.tag.createFabric,
    );

    return mapFabricCreateContextDtoToDomain(res.data);
  },

  async getFabricUpdateContext(id: string): Promise<FabricUpdateContextDomain> {
    const res = await apiClient.get<FabricUpdateContextDtoResponse>(
      API_ROUTES.tag.updateFabric(id),
    );

    return mapFabricUpdateContextDtoToDomain(res.data);
  },

  async createFabric(data: FabricFormData): Promise<{ id: string }> {
    const dto = mapFabricFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.tag.createFabric,
      dto,
    );

    return { id: res.data.id };
  },

  async updateFabric(
    id: string,
    data: FabricFormData,
  ): Promise<{ id: string }> {
    const dto = mapFabricFormToUpdateDto(data);

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.tag.updateFabric(id),
      dto,
    );

    return { id: res.data.id };
  },

  async bulkCreateFabric(data: FabricBulkCreateDto): Promise<void> {
    await apiClient.post(API_ROUTES.tag.bulkCreateFabric, data);
  },
};
