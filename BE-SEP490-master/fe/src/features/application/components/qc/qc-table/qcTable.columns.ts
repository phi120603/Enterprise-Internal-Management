import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const qcCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.application.qc);

export const QC_TABLE_COLUMNS = [
  commonCol("index"),
  qcCol("title"),
  qcCol("createdBy"),
  qcCol("createdAt"),
  qcCol("status"),
  qcCol("approvalStep"),
  commonCol("action", "actionXWide"),
];
