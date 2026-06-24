import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const warehouseCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.inventory.warehouse,
);

export const WAREHOUSE_TABLE_COLUMNS = [
  commonCol("index"),
  warehouseCol("name"),
  warehouseCol("createdAt"),
  commonCol("action"),
];
