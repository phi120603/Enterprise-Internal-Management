import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { type DateRange } from "react-day-picker";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { WAREHOUSE_TYPE, type WarehouseType } from "./warehouse.model";

const INV = LOCALE_KEYS.inventory;

export type WarehouseFormData = {
  name: string;
  description: string;
  warehouseType: WarehouseType;
};

export const DEFAULT_WAREHOUSE_FORM: WarehouseFormData = {
  name: "",
  description: "",
  warehouseType: WAREHOUSE_TYPE.material,
};

export type WarehouseFilters = {
  name?: string;
  createdAt?: DateRange;
  warehouseType?: WarehouseType;
};

export type WarehouseSortField = "name" | "createdAt";

export const WAREHOUSE_SORT_CONFIG = [
  {
    field: "name",
    label: translateKey(INV.warehouse.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "createdAt",
    label: translateKey(INV.warehouse.labels.createdAt),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<WarehouseSortField>[];

export const WAREHOUSE_MAX_LENGTH = {
  name: 200,
  description: 5000,
} as const;

export type WarehouseFormSavedData = WarehouseFormData;
