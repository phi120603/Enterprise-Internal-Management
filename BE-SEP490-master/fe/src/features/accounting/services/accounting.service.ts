import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type UncDetailDto,
  type UncExportDomain,
  type UncExportDto,
  type UncFilters,
  type UncFormData,
  type UncTableDto,
  mapUncExportDtoToDomain,
  mapUncFormToCreateDto,
  mapUncFormToUpdateDto,
  mapUncTableDtoToDomain,
  mapUncDetailDtoToDomain,
  type UncTableDomain,
  type UncDetailDomain,
} from "../entities/unc";
import {
  type InvoiceDetailDto,
  type InvoiceExportDomain,
  type InvoiceExportDto,
  type InvoiceFilters,
  type InvoiceFormData,
  type InvoiceTableDto,
  mapInvoiceExportDtoToDomain,
  mapInvoiceFormToCreateDto,
  mapInvoiceFormToUpdateDto,
  mapInvoiceTableDtoToDomain,
  mapInvoiceDetailDtoToDomain,
  type InvoiceTableDomain,
  type InvoiceDetailDomain,
} from "../entities/invoice";

import { buildInvoiceQuery, buildUncQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const accountingService = {
  async getInvoices(
    params?: TableQuery<InvoiceFilters>,
  ): Promise<InvoiceTableDomain[]> {
    const res = await apiClient.get<InvoiceTableDto[]>(
      API_ROUTES.accounting.invoices,
      {
        params: buildInvoiceQuery(params ?? {}),
      },
    );

    return res.data.map(mapInvoiceTableDtoToDomain);
  },

  async getInvoicesExport(
    params?: TableQuery<InvoiceFilters>,
  ): Promise<InvoiceExportDomain[]> {
    const res = await apiClient.get<InvoiceExportDto[]>(
      API_ROUTES.accounting.invoices,
      {
        params: buildInvoiceQuery(params ?? {}),
      },
    );

    return res.data.map(mapInvoiceExportDtoToDomain);
  },

  async getInvoiceById(id: string): Promise<InvoiceDetailDomain> {
    const res = await apiClient.get<InvoiceDetailDto>(
      API_ROUTES.accounting.invoiceDetail(id),
    );

    return mapInvoiceDetailDtoToDomain(res.data);
  },

  async createInvoice(data: InvoiceFormData): Promise<{ id: string }> {
    const dto = mapInvoiceFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.accounting.createInvoice,
      dto,
    );

    return { id: res.data.id };
  },

  async updateInvoice(
    id: string,
    data: InvoiceFormData,
  ): Promise<{ id: string }> {
    const dto = mapInvoiceFormToUpdateDto(data);

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.accounting.updateInvoice(id),
      dto,
    );

    return { id: res.data.id };
  },

  async getUncs(params?: TableQuery<UncFilters>): Promise<UncTableDomain[]> {
    const res = await apiClient.get<UncTableDto[]>(API_ROUTES.accounting.uncs, {
      params: buildUncQuery(params ?? {}),
    });

    return res.data.map(mapUncTableDtoToDomain);
  },

  async getUncsExport(
    params?: TableQuery<UncFilters>,
  ): Promise<UncExportDomain[]> {
    const res = await apiClient.get<UncExportDto[]>(
      API_ROUTES.accounting.uncs,
      {
        params: buildUncQuery(params ?? {}),
      },
    );

    return res.data.map(mapUncExportDtoToDomain);
  },

  async getUncById(id: string): Promise<UncDetailDomain> {
    const res = await apiClient.get<UncDetailDto>(
      API_ROUTES.accounting.uncDetail(id),
    );

    return mapUncDetailDtoToDomain(res.data);
  },

  async createUnc(data: UncFormData): Promise<{ id: string }> {
    const dto = mapUncFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.accounting.createUnc,
      dto,
    );

    return { id: res.data.id };
  },

  async updateUnc(id: string, data: UncFormData): Promise<{ id: string }> {
    const dto = mapUncFormToUpdateDto(data);

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.accounting.updateUnc(id),
      dto,
    );

    return { id: res.data.id };
  },
};
