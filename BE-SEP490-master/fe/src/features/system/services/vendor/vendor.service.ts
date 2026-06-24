import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type VendorTableResponseDomain,
  type VendorDetailResponseDomain,
  type VendorCreateContextDomain,
  type VendorUpdateContextDomain,
  type VendorTableDtoResponse,
  type VendorDetailDtoResponse,
  type VendorCreateContextDtoResponse,
  type VendorUpdateContextDtoResponse,
  type VendorExportDomain,
  type VendorFilters,
  type VendorFormData,
  mapVendorTableDtoResponseToDomain,
  mapVendorDetailDtoResponseToDomain,
  mapVendorCreateContextDtoToDomain,
  mapVendorUpdateContextDtoToDomain,
  mapVendorExportDtoToDomain,
  mapVendorFormToCreateDto,
  mapVendorFormToUpdateDtoWithOriginalStatus,
  type UpdateVendorResponse,
} from "@/entities/vendor";
import { buildVendorQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const vendorService = {
  async getVendors(
    params?: TableQuery<VendorFilters>,
  ): Promise<VendorTableResponseDomain> {
    const res = await apiClient.get<VendorTableDtoResponse>(
      API_ROUTES.vendor.vendors,
      {
        params: buildVendorQuery(params ?? {}),
      },
    );

    return mapVendorTableDtoResponseToDomain(res.data);
  },

  async getVendorsExport(
    params?: TableQuery<VendorFilters>,
  ): Promise<VendorExportDomain[]> {
    const res = await apiClient.get<VendorTableDtoResponse>(
      API_ROUTES.vendor.vendors,
      {
        params: buildVendorQuery(params ?? {}),
      },
    );

    return (res.data.page.items ?? []).map(mapVendorExportDtoToDomain);
  },

  async getVendorById(id: string): Promise<VendorDetailResponseDomain> {
    const res = await apiClient.get<VendorDetailDtoResponse>(
      API_ROUTES.vendor.vendorDetail(id),
    );

    return mapVendorDetailDtoResponseToDomain(res.data);
  },

  async createVendor(data: VendorFormData): Promise<{ id: string }> {
    const dto = mapVendorFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.vendor.createVendor,
      dto,
    );

    return { id: res.data.id };
  },

  async updateVendor(
    id: string,
    data: VendorFormData,
    originalStatus: VendorFormData["status"],
  ): Promise<UpdateVendorResponse> {
    const dto = mapVendorFormToUpdateDtoWithOriginalStatus(
      data,
      originalStatus,
    );

    const res = await apiClient.put<UpdateVendorResponse>(
      API_ROUTES.vendor.updateVendor(id),
      dto,
    );

    return res.data;
  },

  async getVendorCreateContext(): Promise<VendorCreateContextDomain> {
    const res = await apiClient.get<VendorCreateContextDtoResponse>(
      API_ROUTES.vendor.createVendor,
    );

    return mapVendorCreateContextDtoToDomain(res.data);
  },

  async getVendorUpdateContext(id: string): Promise<VendorUpdateContextDomain> {
    const res = await apiClient.get<VendorUpdateContextDtoResponse>(
      API_ROUTES.vendor.updateVendor(id),
    );

    return mapVendorUpdateContextDtoToDomain(res.data);
  },
};
