import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const itemSourceCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.bod.vendorItemSource,
);

export const VENDOR_ITEM_SOURCE_TABLE_COLUMNS = [
  commonCol("index"),
  itemSourceCol("itemCode"),
  itemSourceCol("itemName"),
  itemSourceCol("itemSkuCode"),
  itemSourceCol("price"),
  itemSourceCol("importedQuantity"),
  itemSourceCol("deliveryDate"),
  commonCol("action"),
];
