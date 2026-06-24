import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const USER_COLUMN_WIDTHS = {
  ...TABLE_COLUMN_MIN_WIDTH.system.user,
} as const;
const userCol = createTableColumnBuilder(USER_COLUMN_WIDTHS);

export const USER_TABLE_COLUMNS = [
  commonCol("index"),
  userCol("name"),
  userCol("department"),
  userCol("role"),
  userCol("status"),
  commonCol("action"),
];
