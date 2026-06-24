import { type ItemCategory } from "./item.model";

export type ItemRow = {
  code: string;
  name: string;
  skuCode: string;
  quantity: number;
  sampleQuantity: number;
  warehouseId: string;
  itemCategory: ItemCategory;
};

export const EMPTY_ITEM_ROW: ItemRow = {
  code: "",
  name: "",
  skuCode: "",
  quantity: 0,
  sampleQuantity: 0,
  warehouseId: "",
  itemCategory: "material",
};

export const ITEM_ROW_FIELDS = [
  "code",
  "name",
  "skuCode",
  "quantity",
  "sampleQuantity",
  "warehouseId",
  "itemCategory",
] as const;
