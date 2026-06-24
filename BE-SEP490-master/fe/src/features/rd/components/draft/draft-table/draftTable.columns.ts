import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const draftCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.rd.draft);

export const DRAFT_TABLE_COLUMNS = [
  commonCol("index"),
  draftCol("name"),
  draftCol("status"),
  draftCol("createBy"),
  draftCol("updateAt"),
  commonCol("action", "actionWide"),
];
