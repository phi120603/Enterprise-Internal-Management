import {
  type WarehouseDetailDomain,
  type WarehouseTableDomain,
} from "./warehouse.model";
import { mockItemTable } from "@/entities/item";
import { WAREHOUSE_TYPE } from "./warehouse.model";

export const mockWarehouseTable: WarehouseTableDomain[] = [
  {
    id: "warehouse-001",
    name: "Kho trung tam",
    createdAt: "2026-01-05T08:00:00.000Z",
    description: "Kho chinh cho nguyen vat lieu va thanh pham.",
    warehouseType: WAREHOUSE_TYPE.material,
  },
  {
    id: "warehouse-002",
    name: "Kho dong goi",
    createdAt: "2026-01-12T08:00:00.000Z",
    description: "Kho phu trach dong goi va xuat hang.",
    warehouseType: WAREHOUSE_TYPE.production,
  },
];

export const mockWarehouseDetail: WarehouseDetailDomain = {
  ...mockWarehouseTable[0],
  items: mockItemTable.filter((item) => item.warehouseId === "warehouse-001"),
};
