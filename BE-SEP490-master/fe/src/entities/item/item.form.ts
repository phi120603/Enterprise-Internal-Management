import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { type ItemCategory } from "./item.model";
import { type DateRange } from "react-day-picker";
import { type ItemStatus } from "./item.model";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type NumberRangeValue } from "@/components/composite/filter/number-range-filter";

const INV = LOCALE_KEYS.inventory;

export type ItemFormData = {
  code: string;
  name: string;
  skuCode: string;
  description: string;
};

export const DEFAULT_ITEM_FORM: ItemFormData = {
  code: "",
  name: "",
  skuCode: "",
  description: "",
};

export type ItemFilters = {
  code?: string;
  name?: string;
  skuCode?: string;
  warehouseName?: string;
  quantity?: NumberRangeValue;
  sampleQuantity?: NumberRangeValue;
  weightedAverage?: NumberRangeValue;
  warehouseId?: string;
  itemCategory?: ItemCategory;
  itemStatus?: ItemStatus;
  lastUpdated?: DateRange;
  includeHidden?: boolean;
};

export type ItemSortField =
  | "code"
  | "name"
  | "skuCode"
  | "warehouseName"
  | "quantity"
  | "sampleQuantity"
  | "weightedAverageValue"
  | "itemCategory"
  | "itemStatus"
  | "lastUpdated";

export const ITEM_SORT_CONFIG = [
  {
    field: "code",
    label: translateKey(INV.item.labels.code),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "name",
    label: translateKey(INV.item.labels.name),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "skuCode",
    label: translateKey(INV.item.labels.skuCode),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "warehouseName",
    label: translateKey(INV.item.labels.warehouseName),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "quantity",
    label: translateKey(INV.item.labels.quantity),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "sampleQuantity",
    label: translateKey(INV.item.labels.sampleQuantity),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "weightedAverageValue",
    label: translateKey(INV.item.labels.weightedAverage),
    optionType: SORT_OPTION_TYPES.number,
  },
  {
    field: "itemCategory",
    label: translateKey(INV.item.labels.itemCategory),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "itemStatus",
    label: translateKey(INV.item.labels.itemStatus),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "lastUpdated",
    label: translateKey(INV.item.labels.lastUpdated),
    optionType: SORT_OPTION_TYPES.time,
  },
] satisfies SortConfig<ItemSortField>[];

export const ITEM_MAX_LENGTH = {
  code: 50,
  name: 100,
  skuCode: 50,
  description: 10000,
} as const;

export type ItemFormSavedData = ItemFormData;
