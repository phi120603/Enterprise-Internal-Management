import { type ItemTableDomain } from "@/entities/item";

export const WAREHOUSE_TYPE = {
  material: "MATERIAL",
  production: "PRODUCTION",
} as const;

export type WarehouseType =
  (typeof WAREHOUSE_TYPE)[keyof typeof WAREHOUSE_TYPE];

type WarehouseBase = {
  id: string;
  name: string;
  createdAt: string;
  // Description is rich-text content persisted as HTML string.
  description: string;
  warehouseType: WarehouseType;
};

export type WarehouseTableDomain = WarehouseBase;

export type WarehouseDetailDomain = WarehouseBase & {
  items: ItemTableDomain[];
};

export type WarehouseTablePermsDomain = {
  canViewDetail: boolean;
  canCreate: boolean;
};

export type WarehouseDetailPermsDomain = {
  canUpdate: boolean;
  canViewItemDetail: boolean;
};

export type WarehouseTableResponseDomain = {
  page: {
    items: WarehouseTableDomain[];
    total: number;
  };
  perms: WarehouseTablePermsDomain;
};

export type WarehouseDetailResponseDomain = {
  warehouse: WarehouseDetailDomain;
  perms: WarehouseDetailPermsDomain;
};

export type WarehouseCreateContextDomain = {};

export type WarehouseUpdateContextDomain = {
  warehouse: WarehouseDetailDomain;
};
