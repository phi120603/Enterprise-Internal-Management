import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type ItemDetailDtoResponse,
  type ItemDetailResponseDomain,
  type ItemExportDomain,
  type ItemExportDto,
  type ItemFilters,
  type ItemFormData,
  type ItemTableResponseDomain,
  type ItemTableDtoResponse,
  type ItemUpdateContextDomain,
  type ItemUpdateContextDtoResponse,
  mapItemDetailResponseDtoToDomain,
  mapItemExportDtoToDomain,
  mapItemFormToUpdateDto,
  mapItemTableResponseDtoToDomain,
  mapItemUpdateContextDtoToDomain,
} from "@/entities/item";
import {
  type WarehouseCreateContextDomain,
  type WarehouseCreateContextDtoResponse,
  type WarehouseDetailDtoResponse,
  type WarehouseDetailResponseDomain,
  type WarehouseFilters,
  type WarehouseFormData,
  type WarehouseTableDtoResponse,
  type WarehouseTableResponseDomain,
  type WarehouseUpdateContextDomain,
  type WarehouseUpdateContextDtoResponse,
  mapWarehouseCreateContextDtoToDomain,
  mapWarehouseDetailResponseDtoToDomain,
  mapWarehouseFormToCreateDto,
  mapWarehouseFormToUpdateDto,
  mapWarehouseTableResponseDtoToDomain,
  mapWarehouseUpdateContextDtoToDomain,
} from "@/entities/warehouse";
import { buildItemQuery, buildWarehouseQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

type PageListDto<T> = { items: T[]; total: number };

export const inventoryService = {
  async getWarehouses(
    params?: TableQuery<WarehouseFilters>,
  ): Promise<WarehouseTableResponseDomain> {
    const res = await apiClient.get<WarehouseTableDtoResponse>(
      API_ROUTES.inventory.warehouses,
      {
        params: buildWarehouseQuery(params ?? {}),
      },
    );

    return mapWarehouseTableResponseDtoToDomain(res.data);
  },

  async getWarehouseById(id: string): Promise<WarehouseDetailResponseDomain> {
    const res = await apiClient.get<WarehouseDetailDtoResponse>(
      API_ROUTES.inventory.warehouseDetail(id),
    );

    return mapWarehouseDetailResponseDtoToDomain(res.data);
  },

  async getWarehouseCreateContext(): Promise<WarehouseCreateContextDomain> {
    const res = await apiClient.get<WarehouseCreateContextDtoResponse>(
      API_ROUTES.inventory.createWarehouse,
    );

    return mapWarehouseCreateContextDtoToDomain(res.data);
  },

  async getWarehouseUpdateContext(
    id: string,
  ): Promise<WarehouseUpdateContextDomain> {
    const res = await apiClient.get<WarehouseUpdateContextDtoResponse>(
      API_ROUTES.inventory.updateWarehouse(id),
    );

    return mapWarehouseUpdateContextDtoToDomain(res.data);
  },

  async createWarehouse(data: WarehouseFormData): Promise<{ id: string }> {
    const dto = mapWarehouseFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.inventory.createWarehouse,
      dto,
    );

    return { id: res.data.id };
  },

  async updateWarehouse(
    id: string,
    data: WarehouseFormData,
  ): Promise<{ id: string }> {
    const dto = mapWarehouseFormToUpdateDto(data);

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.inventory.updateWarehouse(id),
      dto,
    );

    return { id: res.data.id };
  },

  async getItems(
    params?: TableQuery<ItemFilters>,
  ): Promise<ItemTableResponseDomain> {
    const res = await apiClient.get<ItemTableDtoResponse>(
      API_ROUTES.inventory.items,
      {
        params: buildItemQuery(params ?? {}),
      },
    );

    return mapItemTableResponseDtoToDomain(res.data);
  },

  async getItemsExport(
    params?: TableQuery<ItemFilters>,
  ): Promise<ItemExportDomain[]> {
    const res = await apiClient.get<PageListDto<ItemExportDto>>(
      API_ROUTES.inventory.items,
      {
        params: buildItemQuery(params ?? {}),
      },
    );

    const rows = res.data.items ?? [];
    return rows.map(mapItemExportDtoToDomain);
  },

  async getItemById(
    id: string,
    warehouseId?: string,
  ): Promise<ItemDetailResponseDomain> {
    const res = await apiClient.get<ItemDetailDtoResponse>(
      API_ROUTES.inventory.itemDetail(id),
      {
        params: warehouseId ? { warehouseId } : undefined,
      },
    );

    return mapItemDetailResponseDtoToDomain(res.data);
  },

  async getItemUpdateContext(id: string): Promise<ItemUpdateContextDomain> {
    const res = await apiClient.get<ItemUpdateContextDtoResponse>(
      API_ROUTES.inventory.updateItem(id),
    );

    return mapItemUpdateContextDtoToDomain(res.data);
  },

  async updateItem(
    id: string,
    data: ItemFormData,
    file?: File | Blob | null,
  ): Promise<{ id: string }> {
    const dto = mapItemFormToUpdateDto(data);
    const formData = new FormData();
    formData.append(
      "data",
      new Blob([JSON.stringify(dto)], { type: "application/json" }),
    );
    if (file) {
      formData.append(
        "file",
        file instanceof File
          ? file
          : new File([file], "photo.jpg", { type: "image/jpeg" }),
      );
    }

    const res = await apiClient.put<{ id: string }>(
      API_ROUTES.inventory.updateItem(id),
      formData,
      { headers: { "Content-Type": null } },
    );

    return { id: res.data.id };
  },
};
