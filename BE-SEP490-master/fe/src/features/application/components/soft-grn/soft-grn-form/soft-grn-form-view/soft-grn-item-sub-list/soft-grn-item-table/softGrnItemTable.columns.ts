import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);

export function getSoftGrnItemTableColumns() {
  return [
    commonCol("index", "indexCompact"),
    { key: "item", minWidth: 220 },
    { key: "sketchQualify", minWidth: 220 },
    { key: "unitPrice", minWidth: 140 },
    { key: "importedQuantity", minWidth: 130 },
    { key: "total", minWidth: 140 },
    commonCol("action"),
  ];
}
