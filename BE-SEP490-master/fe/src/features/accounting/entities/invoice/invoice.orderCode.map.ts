import { INVOICE_ORDER_CODE, type InvoiceOrderCode } from "./invoice.model";
import { INVOICE_UI_ORDER_CODE, type InvoiceUiOrderCode } from "./invoice.ui";
import { type InvoiceDtoOrderCode } from "./invoice.dto";

export const INVOICE_ORDER_CODE_DTO_TO_DOMAIN: Record<
  InvoiceDtoOrderCode,
  InvoiceOrderCode
> = {
  SO: INVOICE_ORDER_CODE.so,
  PO: INVOICE_ORDER_CODE.po,
};

export const INVOICE_ORDER_CODE_DOMAIN_TO_DTO: Record<
  InvoiceOrderCode,
  InvoiceDtoOrderCode
> = {
  [INVOICE_ORDER_CODE.so]: "SO",
  [INVOICE_ORDER_CODE.po]: "PO",
};

export const INVOICE_ORDER_CODE_DOMAIN_TO_UI: Record<
  InvoiceOrderCode,
  InvoiceUiOrderCode
> = {
  [INVOICE_ORDER_CODE.so]: INVOICE_UI_ORDER_CODE.so,
  [INVOICE_ORDER_CODE.po]: INVOICE_UI_ORDER_CODE.po,
};

export const INVOICE_ORDER_CODE_UI_TO_DOMAIN: Record<
  InvoiceUiOrderCode,
  InvoiceOrderCode
> = {
  [INVOICE_UI_ORDER_CODE.so]: INVOICE_ORDER_CODE.so,
  [INVOICE_UI_ORDER_CODE.po]: INVOICE_ORDER_CODE.po,
};
