import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const obCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.inventory.itemOutbound,
);

export const ITEM_OUTBOUND_TABLE_COLUMNS = [
  commonCol("index"),
  obCol("outboundNoteTitle"),
  obCol("exportQuantity"),
  obCol("createdAt"),
];
