import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const executionCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.planning.execution,
);

export const EXECUTION_TABLE_COLUMNS = [
  commonCol("index", { width: TABLE_COLUMN_MIN_WIDTH.common.index }),
  executionCol("name"),
  executionCol("createdTime"),
  executionCol("progress"),
  executionCol("actualStartDate"),
  executionCol("actualDueDate"),
  executionCol("assignee"),
  executionCol("note"),
];
