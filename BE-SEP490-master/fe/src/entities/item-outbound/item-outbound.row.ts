export type ItemOutboundRow = {
  itemId: string;
  exportedQuantity: number;
};

export const EMPTY_ITEM_OUTBOUND_ROW: ItemOutboundRow = {
  itemId: "",
  exportedQuantity: 0,
};

export const ITEM_OUTBOUND_ROW_FIELDS = ["itemId", "exportedQuantity"] as const;
