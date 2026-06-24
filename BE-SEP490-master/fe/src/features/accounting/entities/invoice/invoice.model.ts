export const INVOICE_ORDER_CODE = {
  so: "so",
  po: "po",
} as const;

export type InvoiceOrderCode =
  (typeof INVOICE_ORDER_CODE)[keyof typeof INVOICE_ORDER_CODE];

export const INVOICE_STATUS = {
  paid: "paid",
  unpaid: "unpaid",
} as const;

export type InvoiceStatus =
  (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS];

type InvoiceBase = {
  id: string;
  partner: string;
  orderCode: InvoiceOrderCode;
  price: number;
  status: InvoiceStatus;
  dueDate: string;
};

export type InvoiceTableDomain = InvoiceBase;

export type InvoiceDetailDomain = InvoiceBase;
