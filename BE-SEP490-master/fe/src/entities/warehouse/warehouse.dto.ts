import { type ItemDetailDto } from "@/entities/item";
import { type PageListResponse } from "@/types";

export type WarehouseDtoType = "MATERIAL" | "PRODUCTION";

type WarehouseBaseDto = {
  id: string;
  name: string;
  createdAt: string;
  description: string;
  warehouseType: WarehouseDtoType;
};

export type WarehouseSummaryDto = {
  warehouseId: string;
  warehouseName: string;
  warehouseType: WarehouseDtoType;
};

export type WarehouseTableDto = WarehouseBaseDto;

export type WarehouseDetailDto = WarehouseBaseDto & {
  items: ItemDetailDto[];
};

export type WarehouseTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;
};

export type WarehouseDetailPerms = {
  canUpdate: boolean;
  canViewItemDetail: boolean;
};

export type WarehouseTableDtoResponse = {
  page: PageListResponse<WarehouseTableDto>;
  perms: WarehouseTablePerms;
};

export type WarehouseDetailDtoResponse = {
  warehouse: WarehouseDetailDto;
  perms: WarehouseDetailPerms;
};

export type WarehouseCreateContextDtoResponse = {};

export type WarehouseUpdateContextDtoResponse = {
  warehouse: WarehouseDetailDto;
};

export type WarehouseCreateDto = {
  name: string;
  description: string;
  warehouseType: WarehouseDtoType;
};

export type WarehouseUpdateDto = {
  name: string;
  description: string;
};
