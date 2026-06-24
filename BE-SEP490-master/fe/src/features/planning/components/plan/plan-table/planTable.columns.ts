import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const planCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.planning.plan);

export const PLAN_TABLE_COLUMNS = [
  planCol("name"),
  planCol("createdTime"),
  planCol("status"),
  planCol("type"),
  planCol("progress", "type"),
  commonCol("action"),
];
