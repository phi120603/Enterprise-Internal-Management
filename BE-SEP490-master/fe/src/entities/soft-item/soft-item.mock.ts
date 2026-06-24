import { type SoftItemExportDomain } from "./soft-item.export";
import { SOFT_ITEM_CATEGORY, type SoftItem } from "./soft-item.model";
import { SOFT_ITEM_CATEGORY_UI } from "./soft-item.ui";

export const mockSoftItemTable: SoftItem[] = [
  {
    itemId: "soft-item-001",
    image: "",
    code: "MAT-001",
    name: "Cotton 40s",
    skuCode: "SKU-MAT-001",
    importedQuantity: 1200,
    passedQuantity: 1000,
    failedQuantity: 200,
    unitPrice: 5000,
    warehouseId: "warehouse-001",
    warehouseName: "Kho nguyên liệu 1",
    itemCategory: SOFT_ITEM_CATEGORY.material,
    note: "Vải cotton 40s có chất lượng không đồng đều, cần kiểm tra kỹ trước khi nhập kho",
    fabricCategorySketch: {
      id: "fabric-category-sketch-001",
      name: "Cotton 40s",
      qualify: "Dat yeu cau vat lieu chinh",
    },
    sketch: {
      id: "sketch-001",
      name: "Polo basic",
      qualify: "Dat yeu cau mau thu",
    },
  },
  {
    itemId: "soft-item-002",
    image: "",
    code: "PRD-001",
    name: "Ao polo basic",
    skuCode: "SKU-PRD-001",
    importedQuantity: 300,
    passedQuantity: 300,
    failedQuantity: 0,
    unitPrice: 5000,
    warehouseId: "warehouse-002",
    warehouseName: "Kho sản phẩm 2",
    itemCategory: SOFT_ITEM_CATEGORY.product,
    note: "Sản phẩm đã đạt yêu cầu chất lượng",
    fabricCategorySketch: {
      id: "fabric-category-sketch-002",
      name: "Jersey",
      qualify: "Dat yeu cau do ben vai",
    },
    sketch: {
      id: "sketch-002",
      name: "Ao polo basic",
      qualify: "Dat yeu cau san pham mau",
    },
  },
];

export const mockSoftItemDetail: SoftItem = mockSoftItemTable[0];

export const mockSoftItemExport: SoftItemExportDomain[] = mockSoftItemTable.map(
  (item) => ({
    itemId: item.itemId,
    image: item.image,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    importedQuantity: item.importedQuantity,
    passedQuantity: item.passedQuantity,
    failedQuantity: item.failedQuantity,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    itemCategory: SOFT_ITEM_CATEGORY_UI[item.itemCategory],
  }),
);
