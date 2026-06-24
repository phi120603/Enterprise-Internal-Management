import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const projectCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.planning.project,
);

export const PROJECT_TABLE_COLUMNS = [
  commonCol("index", "indexCompact"),
  projectCol("name"),
  projectCol("createdTime"),
  projectCol("planCount"),
  commonCol("action"),
];
