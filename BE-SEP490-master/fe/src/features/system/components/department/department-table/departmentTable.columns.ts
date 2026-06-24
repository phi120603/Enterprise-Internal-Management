import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const departmentCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.system.department,
);

export const DEPARTMENT_TABLE_COLUMNS = [
  commonCol("index"),
  departmentCol("name"),
  departmentCol("status"),
  commonCol("action", "actionWide"),
];
