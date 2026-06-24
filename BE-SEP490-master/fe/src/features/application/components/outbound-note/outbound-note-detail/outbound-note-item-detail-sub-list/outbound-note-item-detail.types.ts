import { type ItemOutboundUi } from "@/entities/item-outbound";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type SortConfig, SORT_OPTION_TYPES } from "@/types";
import { makeStringFilterFn } from "@/utils";

const OBN = LOCALE_KEYS.application.outboundNote;
const INV = LOCALE_KEYS.inventory;

export type OutboundNoteItemFilters = {
  code?: string;
  name?: string;
  skuCode?: string;
  warehouseName?: string;
};

export type OutboundNoteItemSortField =
  | "code"
  | "name"
  | "skuCode"
  | "warehouseName"
  | "oldQuantity"
  | "exportedQuantity"
  | "remainingQuantity";

export type OutboundNoteItemRow = ItemOutboundUi & {
  oldQuantity: number;
  exportedQuantity: number;
  remainingQuantity: number;
};

export const OUTBOUND_NOTE_ITEM_SORT_CONFIG: SortConfig<OutboundNoteItemSortField>[] =
  [
    {
      field: "code",
      label: translateKey(INV.item.labels.code),
      optionType: SORT_OPTION_TYPES.text,
    },
    {
      field: "name",
      label: translateKey(INV.item.labels.name),
      optionType: SORT_OPTION_TYPES.text,
    },
    {
      field: "skuCode",
      label: translateKey(INV.item.labels.skuCode),
      optionType: SORT_OPTION_TYPES.text,
    },
    {
      field: "warehouseName",
      label: translateKey(INV.item.labels.warehouseName),
      optionType: SORT_OPTION_TYPES.text,
    },
    {
      field: "oldQuantity",
      label: translateKey(OBN.labels.currentQuantity),
      optionType: SORT_OPTION_TYPES.number,
    },
    {
      field: "exportedQuantity",
      label: translateKey(OBN.labels.exportedQuantity),
      optionType: SORT_OPTION_TYPES.number,
    },
    {
      field: "remainingQuantity",
      label: translateKey(OBN.labels.remainingQuantity),
      optionType: SORT_OPTION_TYPES.number,
    },
  ];

export const OUTBOUND_NOTE_ITEM_QUERY_CAPABILITIES = {
  filters: true,
  sorts: true,
  pagination: false,
} as const;

export function mapOutboundNoteItemsToRows(
  items: ItemOutboundUi[],
): OutboundNoteItemRow[] {
  return items.map((item) => {
    const oldQuantity = item.oldQuantity ?? 0;
    const exportedQuantity = item.exportedQuantity ?? 0;

    return {
      ...item,
      oldQuantity,
      exportedQuantity,
      remainingQuantity: oldQuantity - exportedQuantity,
    };
  });
}

export function createOutboundNoteItemFilterFn(
  filters: OutboundNoteItemFilters,
) {
  const codeFilter = makeStringFilterFn(
    (item: OutboundNoteItemRow) => item.code,
    filters.code,
  );
  const nameFilter = makeStringFilterFn(
    (item: OutboundNoteItemRow) => item.name,
    filters.name,
  );
  const skuCodeFilter = makeStringFilterFn(
    (item: OutboundNoteItemRow) => item.skuCode,
    filters.skuCode,
  );
  const warehouseFilter = makeStringFilterFn(
    (item: OutboundNoteItemRow) => item.warehouseName,
    filters.warehouseName,
  );

  if (!codeFilter && !nameFilter && !skuCodeFilter && !warehouseFilter) {
    return undefined;
  }

  return (item: OutboundNoteItemRow) => {
    return (
      (!codeFilter || codeFilter(item)) &&
      (!nameFilter || nameFilter(item)) &&
      (!skuCodeFilter || skuCodeFilter(item)) &&
      (!warehouseFilter || warehouseFilter(item))
    );
  };
}
