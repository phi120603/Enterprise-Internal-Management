import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const uncCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.accounting.unc);

export const UNC_TABLE_COLUMNS = [
  uncCol("uncCode", "code"),
  uncCol("createdAt"),
  uncCol("amount"),
  uncCol("processedDate"),
  commonCol("action"),
];
