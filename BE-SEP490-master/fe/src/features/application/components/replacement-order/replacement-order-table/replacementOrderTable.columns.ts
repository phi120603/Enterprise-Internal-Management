import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const replacementOrderCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.replacementOrder,
);

export const QC_TABLE_COLUMNS = [
  commonCol("index"),
  replacementOrderCol("title"),
  replacementOrderCol("createdBy"),
  replacementOrderCol("createdAt"),
  replacementOrderCol("status"),
  replacementOrderCol("approvalStep"),
  commonCol("action", "actionXWide"),
];
