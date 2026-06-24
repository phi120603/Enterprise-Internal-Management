import { TABLE_CELL_ALIGN } from "@/components/composite/table";
import { LOCALE_KEYS } from "@/locales";

const OBN = LOCALE_KEYS.application.outboundNote;
const INV = LOCALE_KEYS.inventory;

export const ITEM_HEADERS = [
  { key: "code" as const, label: INV.item.labels.code, align: undefined },
  { key: "name" as const, label: INV.item.labels.name, align: undefined },
  {
    key: "skuCode" as const,
    label: INV.item.labels.skuCode,
    align: undefined,
  },
  {
    key: "warehouseName" as const,
    label: INV.item.labels.warehouseName,
    align: undefined,
  },
  {
    key: "oldQuantity" as const,
    label: OBN.labels.currentQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "exportedQuantity" as const,
    label: OBN.labels.exportedQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "remainingQuantity" as const,
    label: OBN.labels.remainingQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
];

export const TABLE_COLUMNS = [
  { key: "code", minWidth: 120 },
  { key: "name", minWidth: 180 },
  { key: "skuCode", minWidth: 140 },
  { key: "warehouseName", minWidth: 180 },
  { key: "oldQuantity", minWidth: 120 },
  { key: "exportedQuantity", minWidth: 120 },
  { key: "remainingQuantity", minWidth: 140 },
];
