import { createExcelConfig, createExcelSchema, type ExcelSchema } from "@/lib";
import { type OutboundNoteItemRow } from "./outbound-note-item-detail.types";

export type OutboundNoteItemExportDomain = {
  code: string;
  name: string;
  skuCode: string;
  warehouseName: string;
  oldQuantity: number;
  exportedQuantity: number;
  remainingQuantity: number;
};

const itemExportSchema = createExcelSchema<OutboundNoteItemExportDomain>()({
  code: {
    header: "Ma hang",
    required: true,
    width: 20,
  },
  name: {
    header: "Ten",
    required: true,
    width: 28,
  },
  skuCode: {
    header: "Ma SKU",
    required: false,
    width: 20,
  },
  warehouseName: {
    header: "Kho",
    required: false,
    width: 28,
  },
  oldQuantity: {
    header: "So luong hien tai",
    required: true,
    width: 18,
  },
  exportedQuantity: {
    header: "So luong xuat",
    required: true,
    width: 18,
  },
  remainingQuantity: {
    header: "So luong con lai",
    required: true,
    width: 18,
  },
} satisfies ExcelSchema<OutboundNoteItemExportDomain>);

export const outboundNoteItemExcelExportConfig =
  createExcelConfig<OutboundNoteItemExportDomain>(
    itemExportSchema,
    "Excel chi tiet hang hoa xuat kho",
  );

export function mapOutboundNoteItemRowsToExport(
  rows: OutboundNoteItemRow[],
): OutboundNoteItemExportDomain[] {
  return rows.map((item) => ({
    code: item.code ?? "",
    name: item.name ?? "",
    skuCode: item.skuCode ?? "",
    warehouseName: item.warehouseName ?? "",
    oldQuantity: item.oldQuantity,
    exportedQuantity: item.exportedQuantity,
    remainingQuantity: item.remainingQuantity,
  }));
}
