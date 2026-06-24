import { type ItemCategory } from "@/entities/item";

export type ItemOutbound = {
  id: string;
  itemId?: string;
  image?: string;
  code?: string;
  name?: string;
  skuCode?: string;
  itemCategory?: ItemCategory;
  warehouseId?: string;
  warehouseName?: string;
  outboundNoteId?: string;
  outboundNoteTitle?: string;
  oldQuantity?: number;
  exportedQuantity: number;
};
