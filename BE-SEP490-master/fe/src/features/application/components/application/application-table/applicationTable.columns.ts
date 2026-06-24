import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const appCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.application,
);

export const APPLICATION_TABLE_COLUMNS = [
  commonCol("index"),
  appCol("title"),
  appCol("creator"),
  appCol("type"),
  appCol("status"),
  appCol("createdAt"),
  appCol("approvalStep"),
  commonCol("action", "actionXWide"),
];
