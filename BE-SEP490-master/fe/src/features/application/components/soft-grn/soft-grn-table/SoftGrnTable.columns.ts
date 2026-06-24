import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const hardGrnCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.hardGrn,
);

export const SOFT_GRN_TABLE_COLUMNS = [
  commonCol("index", "indexCompact"),
  hardGrnCol("title"),
  hardGrnCol("record"),
  hardGrnCol("itemCategory"),
  hardGrnCol("createdAt"),
  hardGrnCol("createdBy"),
  hardGrnCol("status"),
  hardGrnCol("approvalStep"),
  commonCol("action"),
];
