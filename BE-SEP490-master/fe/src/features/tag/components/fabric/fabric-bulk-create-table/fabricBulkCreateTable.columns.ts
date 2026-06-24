import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const fabricCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.tag.fabric);

export const FABRIC_BULK_CREATE_TABLE_COLUMNS = [
  commonCol("index"),
  fabricCol("name"),
  fabricCol("code"),
  fabricCol("material"),
  { key: "note", minWidth: 200 },
  commonCol("action", "actionWide"),
];
