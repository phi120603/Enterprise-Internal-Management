import { INVOICE_ORDER_CODE, type InvoiceOrderCode } from "./invoice.model";
import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

const ACC = LOCALE_KEYS.accounting;

export type InvoiceFormData = {
  partner: string;
  orderCode: InvoiceOrderCode;
  price: number;
  dueDate: string;
};

export const DEFAULT_INVOICE_FORM: InvoiceFormData = {
  partner: "",
  orderCode: INVOICE_ORDER_CODE.so,
  price: 0,
  dueDate: "",
};

export type InvoiceFilters = {
  name?: string;
};

export type InvoiceSortField = "partner" | "orderCode" | "dueDate" | "status";

export const INVOICE_MAX_LENGTH = {
  partner: 100,
} as const;

export type InvoiceFormSavedData = InvoiceFormData;

export const INVOICE_SORT_CONFIG = [
  {
    field: "partner",
    label: translateKey(ACC.invoice.labels.partner),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "orderCode",
    label: translateKey(ACC.invoice.labels.orderCode),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "dueDate",
    label: translateKey(ACC.invoice.labels.dueDate),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "status",
    label: translateKey(ACC.invoice.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
] satisfies SortConfig<InvoiceSortField>[];
