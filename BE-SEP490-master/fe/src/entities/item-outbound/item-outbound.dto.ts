import { type ItemCategoryDto } from "../item";

export type ItemOutboundWarehouseDto = {
  warehouseId: string;
  warehouseName: string;
};

export type ItemOutboundItemDto = {
  itemId: string;
  imageUrl: string;
  code: string;
  name: string;
  skuCode: string;
  itemCategory: ItemCategoryDto;
  warehouse: ItemOutboundWarehouseDto;
};

export type ItemOutboundOutboundNoteDto = {
  outboundNoteId: string;
  title: string;
};

export type ItemOutboundDto = {
  id: string;
  item?: ItemOutboundItemDto;
  outboundNote?: ItemOutboundOutboundNoteDto;
  exportedQuantity: number;
  oldQuantity: number;
};

export type ItemOutboundCreateDto = {
  itemId: string;
  exportedQuantity: number;
};

export type ItemOutboundUpdateDto = {
  itemId: string;
  exportedQuantity: number;
};

export type ItemOutboundExportDto = ItemOutboundDto;
