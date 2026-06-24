import { INVOICE_STATUS, type InvoiceStatus } from "./invoice.model";
import { INVOICE_UI_STATUS, type InvoiceUiStatus } from "./invoice.ui";
import { type InvoiceDtoStatus } from "./invoice.dto";

export const INVOICE_STATUS_DTO_TO_DOMAIN: Record<
  InvoiceDtoStatus,
  InvoiceStatus
> = {
  PAID: INVOICE_STATUS.paid,
  UNPAID: INVOICE_STATUS.unpaid,
};

export const INVOICE_STATUS_DOMAIN_TO_DTO: Record<
  InvoiceStatus,
  InvoiceDtoStatus
> = {
  [INVOICE_STATUS.paid]: "PAID",
  [INVOICE_STATUS.unpaid]: "UNPAID",
};

export const INVOICE_STATUS_DOMAIN_TO_UI: Record<
  InvoiceStatus,
  InvoiceUiStatus
> = {
  [INVOICE_STATUS.paid]: INVOICE_UI_STATUS.paid,
  [INVOICE_STATUS.unpaid]: INVOICE_UI_STATUS.unpaid,
};

export const INVOICE_STATUS_UI_TO_DOMAIN: Record<
  InvoiceUiStatus,
  InvoiceStatus
> = {
  [INVOICE_UI_STATUS.paid]: INVOICE_STATUS.paid,
  [INVOICE_UI_STATUS.unpaid]: INVOICE_STATUS.unpaid,
};
