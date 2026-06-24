import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);

export const FABRIC_CATEGORY_SKETCH_TABLE_COLUMNS = [
  commonCol("index"),
  { key: "fabricCategory", minWidth: 220 },
  { key: "quantity", minWidth: 160 },
  { key: "unit", minWidth: 120 },
  { key: "qualify", minWidth: 220 },
  { key: "note", minWidth: 220 },
  commonCol("action"),
];
