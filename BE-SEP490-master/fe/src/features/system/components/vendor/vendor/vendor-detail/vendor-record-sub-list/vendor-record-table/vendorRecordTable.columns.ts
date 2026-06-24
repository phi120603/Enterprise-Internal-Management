import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const recordCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.bod.vendorRecord,
);

export const VENDOR_RECORD_TABLE_COLUMNS = [
  commonCol("index"),
  recordCol("recordTitle"),
  recordCol("recordType"),
  recordCol("recordApplicationStatus"),
  recordCol("recordCreatedAt"),
  commonCol("action"),
];
