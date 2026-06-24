export const INVOICE_UI_ORDER_CODE = {
  so: "SO",
  po: "PO",
} as const;

export type InvoiceUiOrderCode =
  (typeof INVOICE_UI_ORDER_CODE)[keyof typeof INVOICE_UI_ORDER_CODE];

export const INVOICE_UI_STATUS = {
  paid: "Đã thanh toán",
  unpaid: "Chưa thanh toán",
} as const;

export type InvoiceUiStatus =
  (typeof INVOICE_UI_STATUS)[keyof typeof INVOICE_UI_STATUS];

type InvoiceBaseUi = {
  id: string;
  partnerName: string;
  orderCode: InvoiceUiOrderCode;
  amount: string; // Formatted string with currency, e.g. "1.000.000 VND"
  status: InvoiceUiStatus;
  dueDate: string; // ISO string
};

export type InvoiceTableUi = InvoiceBaseUi;

export type InvoiceDetailUi = InvoiceBaseUi;
