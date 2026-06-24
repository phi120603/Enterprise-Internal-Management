import { createTableColumnBuilder } from "@/components/composite/table";
import { TABLE_COLUMN_MIN_WIDTH } from "@/data/constants/ui/layout";

const commonCol = createTableColumnBuilder(TABLE_COLUMN_MIN_WIDTH.common);
const invoiceCol = createTableColumnBuilder(
  TABLE_COLUMN_MIN_WIDTH.accounting.invoice,
);

export const INVOICE_TABLE_COLUMNS = [
  commonCol("index"),
  invoiceCol("partnerName"),
  invoiceCol("orderCode"),
  invoiceCol("amount"),
  invoiceCol("status"),
  invoiceCol("dueDate"),
  commonCol("action"),
];
