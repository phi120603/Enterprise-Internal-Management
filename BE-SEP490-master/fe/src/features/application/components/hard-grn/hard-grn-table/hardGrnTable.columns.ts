import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const hardGrnCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.hardGrn,
);

export const QC_TABLE_COLUMNS = [
  commonCol("index"),
  hardGrnCol("title"),
  hardGrnCol("createdBy"),
  hardGrnCol("createdAt"),
  hardGrnCol("status"),
  hardGrnCol("approvalStep"),
  commonCol("action", "actionXWide"),
];
