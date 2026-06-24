export const SOFT_ITEM_CATEGORY = {
  material: "material",
  product: "product",
  testMaterial: "testMaterial",
  testProduct: "testProduct",
} as const;

export type SoftItemCategory =
  (typeof SOFT_ITEM_CATEGORY)[keyof typeof SOFT_ITEM_CATEGORY];

export type SoftItemFabricCategorySketch = {
  id: string;
  name: string;
  qualify: string;
};

export type SoftItemSketch = {
  id: string;
  name: string;
  qualify: string;
};

export type SoftItem = {
  itemId?: string;
  image: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  passedQuantity: number;
  failedQuantity: number;
  unitPrice: number;
  warehouseId: string;
  warehouseName: string;
  itemCategory: SoftItemCategory;
  note: string;
  fabricCategorySketch?: SoftItemFabricCategorySketch;
  sketch?: SoftItemSketch;
};
