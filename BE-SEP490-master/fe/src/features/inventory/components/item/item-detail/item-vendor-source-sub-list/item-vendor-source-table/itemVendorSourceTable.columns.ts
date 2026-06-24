import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const vsCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.inventory.vendorSource,
);

export const ITEM_VENDOR_SOURCE_TABLE_COLUMNS = [
  commonCol("index"),
  vsCol("vendorName"),
  vsCol("vendorType"),
  vsCol("price"),
  vsCol("importedQuantity"),
  vsCol("deliveryDate"),
];
