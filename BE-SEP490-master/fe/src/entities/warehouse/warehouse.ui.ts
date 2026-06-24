export const WAREHOUSE_TYPE_LABEL = {
  MATERIAL: "Nguyên liệu",
  PRODUCTION: "Sản xuất",
} as const;

export type WarehouseTypeUi =
  (typeof WAREHOUSE_TYPE_LABEL)[keyof typeof WAREHOUSE_TYPE_LABEL];

type WarehouseBaseUi = {
  id: string;
  name: string;
  createdAt: string;
  description: string;
  warehouseType: WarehouseTypeUi;
};

export type WarehouseTableUi = WarehouseBaseUi;

export type WarehouseDetailUi = WarehouseBaseUi;
