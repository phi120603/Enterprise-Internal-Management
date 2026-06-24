import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const recordCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.record,
);

export const RECORD_TABLE_COLUMNS = [
  commonCol("index", "indexCompact"),
  recordCol("title"),
  recordCol("type"),
  recordCol("creatorName"),
  recordCol("applicationCreatedAt"),
  recordCol("itemCategory"),
  recordCol("vendorName"),
  recordCol("status"),
  recordCol("approvalStep"),
  commonCol("action"),
];
