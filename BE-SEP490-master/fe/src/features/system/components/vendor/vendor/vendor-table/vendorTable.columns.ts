import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const vendorCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.bod.vendor);

export const VENDOR_TABLE_COLUMNS = [
  commonCol("index"),
  vendorCol("name"),
  vendorCol("type"),
  vendorCol("createdAt"),
  vendorCol("status"),
  commonCol("action", "actionWide"),
];
