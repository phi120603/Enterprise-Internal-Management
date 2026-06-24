import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const itemCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.inventory.item);

export const ITEM_TABLE_COLUMNS = [
  commonCol("image", { width: TABLE_COLUMN_MIN_WIDTH.common.imageCell }),
  itemCol("code"),
  itemCol("name"),
  itemCol("skuCode"),
  itemCol("warehouseName"),
  itemCol("quantity"),
  itemCol("sampleQuantity"),
  itemCol("weightedAverage"),
  itemCol("itemCategory"),
  itemCol("itemStatus"),
  itemCol("lastUpdatedAt"),
  commonCol("action"),
];
