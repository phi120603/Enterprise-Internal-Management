import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const draftCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.rd.draft);

export const DRAFT_BULK_CREATE_TABLE_COLUMNS = [
  commonCol("index"),
  draftCol("name"),
  { key: "collectionId", minWidth: 200 },
  { key: "description", minWidth: 240 },
  commonCol("action", "actionWide"),
];
