export type SoftItemCategoryDto =
  | "MATERIAL"
  | "PRODUCT"
  | "TEST_MATERIAL"
  | "TEST_PRODUCT";

export type SoftItemWarehouseDto = {
  warehouseId: string;
  warehouseName: string;
};

export type SoftItemFabricCategorySketchDto = {
  fabricCategoryId: string;
  fabricCategoryName: string;
  fabricCategoryQualify: string;
};

export type SoftItemSketchDto = {
  sketchId: string;
  sketchName: string;
  sketchQualify: string;
};

export type SoftItemDto = {
  itemId?: string;
  imageUrl: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  passedQuantity: number;
  failedQuantity: number;
  unitPrice: number;
  warehouse: SoftItemWarehouseDto;
  itemCategory: SoftItemCategoryDto;
  note: string;
  fabricCategorySketch?: SoftItemFabricCategorySketchDto;
  sketch?: SoftItemSketchDto;
};

export type SoftItemCreateDto = {
  itemId?: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  passedQuantity: number;
  failedQuantity: number;
  unitPrice: number;
  note: string;
  warehouseId: string;
  itemCategory: SoftItemCategoryDto;
  fabricCategorySketchId?: string;
  sketchId?: string;
};

export type SoftItemUpdateDto = {
  itemId?: string;
  code: string;
  name: string;
  skuCode: string;
  importedQuantity: number;
  passedQuantity: number;
  failedQuantity: number;
  unitPrice: number;
  note: string;
  warehouseId: string;
  itemCategory: SoftItemCategoryDto;
  fabricCategorySketchId?: string;
  sketchId?: string;
};

export type SoftItemExportDto = SoftItemDto;
