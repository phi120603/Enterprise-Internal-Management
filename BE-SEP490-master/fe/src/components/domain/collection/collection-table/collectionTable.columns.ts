import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const collectionCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.rd.collection,
);

export const COLLECTION_TABLE_COLUMNS = [
  commonCol("index", "indexCompact"),
  collectionCol("name"),
  commonCol("code"),
  commonCol("updatedAt"),
  commonCol("action"),
];