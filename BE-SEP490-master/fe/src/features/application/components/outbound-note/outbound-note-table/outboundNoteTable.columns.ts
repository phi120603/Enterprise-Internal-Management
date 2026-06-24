import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const outboundNoteCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.application.outboundNote,
);

export const OUTBOUND_NOTE_TABLE_COLUMNS = [
  commonCol("index"),
  outboundNoteCol("title"),
  outboundNoteCol("itemCategory"),
  outboundNoteCol("createdBy"),
  outboundNoteCol("createdAt"),
  outboundNoteCol("status"),
  outboundNoteCol("approvalStep"),
  commonCol("action"),
];
