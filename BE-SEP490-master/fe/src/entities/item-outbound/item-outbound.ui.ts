import { ITEM_CATEGORY_UI, type ItemCategoryUi } from "@/entities/item";

export { ITEM_CATEGORY_UI, type ItemCategoryUi };

export type ItemOutboundUi = {
  id: string;
  itemId?: string;
  imageUrl?: string;
  code?: string;
  name?: string;
  skuCode?: string;
  itemCategory?: ItemCategoryUi;
  warehouseId?: string;
  warehouseName?: string;
  outboundNoteId?: string;
  outboundNoteTitle?: string;
  oldQuantity?: number;
  exportedQuantity: number;
};
