import { type SoftItemCategory } from "./soft-item.model";

export type SoftItemRow = {
  itemId?: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  unitPrice: number;
  passedQuantity: number;
  failedQuantity: number;
  warehouseId: string;
  itemCategory: SoftItemCategory;
  note: string;
  fabricCategorySketchId?: string;
  sketchId?: string;
};

export const EMPTY_SOFT_ITEM_ROW: SoftItemRow = {
  itemId: undefined,
  code: "",
  name: "",
  skuCode: "",
  importedQuantity: 0,
  unitPrice: 0,
  passedQuantity: 0,
  failedQuantity: 0,
  warehouseId: "",
  itemCategory: "material",
  note: "",
  fabricCategorySketchId: undefined,
  sketchId: undefined,
};

export const SOFT_ITEM_ROW_FIELDS = [
  "itemId",
  "code",
  "name",
  "skuCode",
  "importedQuantity",
  "unitPrice",
  "passedQuantity",
  "failedQuantity",
  "warehouseId",
  "itemCategory",
  "fabricCategorySketchId",
  "sketchId",
] as const;
