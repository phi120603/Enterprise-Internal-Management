import { ITEM_CATEGORY_UI } from "@/entities/item";
import { type ItemOutboundExportDomain } from "./item-outbound.export";
import { type ItemOutbound } from "./item-outbound.model";

export const mockItemOutboundTable: ItemOutbound[] = [
  {
    id: "outbound-001",
    itemId: "item-001",
    image: "",
    code: "MAT-001",
    name: "Cotton 40s",
    skuCode: "SKU-MAT-001",
    itemCategory: "material",
    warehouseId: "warehouse-001",
    warehouseName: "Kho nguyên liệu 1",
    outboundNoteId: "note-001",
    outboundNoteTitle: "Đơn xuất kho 001",
    oldQuantity: 1000,
    exportedQuantity: 500,
  },
  {
    id: "outbound-002",
    itemId: "item-002",
    image: "",
    code: "PRD-001",
    name: "Ao polo basic",
    skuCode: "SKU-PRD-001",
    itemCategory: "product",
    warehouseId: "warehouse-002",
    warehouseName: "Kho sản phẩm 2",
    outboundNoteId: "note-002",
    outboundNoteTitle: "Đơn xuất kho 002",
    oldQuantity: 300,
    exportedQuantity: 100,
  },
];

export const mockItemOutboundDetail: ItemOutbound = mockItemOutboundTable[0];

export const mockItemOutboundExport: ItemOutboundExportDomain[] =
  mockItemOutboundTable.map((item) => ({
    id: item.id,
    itemId: item.itemId,
    image: item.image,
    code: item.code,
    name: item.name,
    skuCode: item.skuCode,
    exportedQuantity: item.exportedQuantity,
    warehouseId: item.warehouseId,
    warehouseName: item.warehouseName,
    outboundNoteTitle: item.outboundNoteTitle,
    itemCategory: item.itemCategory
      ? ITEM_CATEGORY_UI[item.itemCategory]
      : undefined,
  }));
