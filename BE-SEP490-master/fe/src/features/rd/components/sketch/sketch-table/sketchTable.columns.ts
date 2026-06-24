import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const sketchCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.rd.sketch);

export const SKETCH_TABLE_COLUMNS = [
  commonCol("index", "indexCompact"),
  sketchCol("name"),
  sketchCol("type"),
  sketchCol("status"),
  sketchCol("versionNo"),
  sketchCol("createBy"),
  sketchCol("updateAt"),
  commonCol("action"),
];
