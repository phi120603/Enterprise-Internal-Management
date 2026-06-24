import { type SoftItemCategory } from "./soft-item.model";

export const SOFT_ITEM_CATEGORY_UI: Record<SoftItemCategory, string> = {
  material: "Nguyên liệu",
  product: "Sản phẩm",
  testMaterial: "Nguyên liệu mẫu",
  testProduct: "Sản phẩm mẫu",
} as const;

export type SoftItemCategoryUi =
  (typeof SOFT_ITEM_CATEGORY_UI)[keyof typeof SOFT_ITEM_CATEGORY_UI];

export type SoftItemFabricCategorySketchUi = {
  id: string;
  name: string;
  qualify: string;
};

export type SoftItemSketchUi = {
  id: string;
  name: string;
  qualify: string;
};

export type SoftItemUi = {
  itemId?: string;
  imageUrl: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  passedQuantity: number;
  failedQuantity: number;
  unitPrice: number;
  warehouseId: string;
  warehouseName: string;
  itemCategory: SoftItemCategoryUi;
  note: string;
  fabricCategorySketch?: SoftItemFabricCategorySketchUi;
  sketch?: SoftItemSketchUi;
};
