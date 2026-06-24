import { type InvoiceUiOrderCode, INVOICE_UI_ORDER_CODE } from "./invoice.ui";

export type InvoiceRow = {
  partner: string;
  orderCode: InvoiceUiOrderCode;
  price: number;
  dueDate: string;
};

export const EMPTY_INVOICE_ROW: InvoiceRow = {
  partner: "",
  orderCode: INVOICE_UI_ORDER_CODE.so,
  price: 0,
  dueDate: "",
};

export const INVOICE_ROW_FIELDS: (keyof InvoiceRow)[] = [
  "partner",
  "orderCode",
  "price",
  "dueDate",
];
