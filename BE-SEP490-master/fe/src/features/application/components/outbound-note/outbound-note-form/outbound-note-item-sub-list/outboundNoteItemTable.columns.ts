import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const outboundNoteCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.outboundNote,
);

export const OUTBOUND_NOTE_ITEM_TABLE_COLUMNS = [
  commonCol("index"),
  outboundNoteCol("title"), // item name
  outboundNoteCol("status"), // currentQuantity
  outboundNoteCol("createdAt"), // exportedQuantity
  outboundNoteCol("createdBy"), // remainingQuantity
  commonCol("action"), // remove
];
