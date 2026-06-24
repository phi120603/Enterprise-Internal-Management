import {
  type InvoiceDetailDomain,
  type InvoiceTableDomain,
  INVOICE_ORDER_CODE,
  INVOICE_STATUS,
} from "./invoice.model";
import { type InvoiceExportDomain } from "./invoice.export";
import { INVOICE_UI_ORDER_CODE, INVOICE_UI_STATUS } from "./invoice.ui";

export const mockInvoiceTable: InvoiceTableDomain[] = [
  {
    id: "1",
    partner: "VinGroup",
    orderCode: INVOICE_ORDER_CODE.so,
    price: 3000000,
    status: INVOICE_STATUS.paid,
    dueDate: "2026-09-02",
  },
  {
    id: "2",
    partner: "FPT",
    orderCode: INVOICE_ORDER_CODE.so,
    price: 1460000,
    status: INVOICE_STATUS.unpaid,
    dueDate: "2026-09-02",
  },
  {
    id: "3",
    partner: "FPT",
    orderCode: INVOICE_ORDER_CODE.po,
    price: 1460000,
    status: INVOICE_STATUS.paid,
    dueDate: "2026-09-02",
  },
  {
    id: "4",
    partner: "VinGroup",
    orderCode: INVOICE_ORDER_CODE.so,
    price: 1460000,
    status: INVOICE_STATUS.unpaid,
    dueDate: "2026-09-02",
  },
  {
    id: "5",
    partner: "VinGroup",
    orderCode: INVOICE_ORDER_CODE.po,
    price: 1460000,
    status: INVOICE_STATUS.unpaid,
    dueDate: "2026-09-02",
  },
  {
    id: "6",
    partner: "FPT",
    orderCode: INVOICE_ORDER_CODE.so,
    price: 1460000,
    status: INVOICE_STATUS.paid,
    dueDate: "2026-09-02",
  },
];

export const mockInvoiceDetail: InvoiceDetailDomain = {
  id: "1",
  partner: "VinGroup",
  orderCode: INVOICE_ORDER_CODE.so,
  price: 3000000,
  status: INVOICE_STATUS.paid,
  dueDate: "2026-09-02",
};

export const mockInvoiceExport: InvoiceExportDomain[] = [
  {
    id: "1",
    partner: "VinGroup",
    orderCode: INVOICE_UI_ORDER_CODE.so,
    price: 3000000,
    status: INVOICE_UI_STATUS.paid,
    dueDate: "2026-09-02",
  },
  {
    id: "2",
    partner: "FPT",
    orderCode: INVOICE_UI_ORDER_CODE.so,
    price: 1460000,
    status: INVOICE_UI_STATUS.unpaid,
    dueDate: "2026-09-02",
  },
  {
    id: "3",
    partner: "FPT",
    orderCode: INVOICE_UI_ORDER_CODE.po,
    price: 1460000,
    status: INVOICE_UI_STATUS.paid,
    dueDate: "2026-09-02",
  },
  {
    id: "4",
    partner: "VinGroup",
    orderCode: INVOICE_UI_ORDER_CODE.so,
    price: 1460000,
    status: INVOICE_UI_STATUS.unpaid,
    dueDate: "2026-09-02",
  },
  {
    id: "5",
    partner: "VinGroup",
    orderCode: INVOICE_UI_ORDER_CODE.po,
    price: 1460000,
    status: INVOICE_UI_STATUS.unpaid,
    dueDate: "2026-09-02",
  },
  {
    id: "6",
    partner: "FPT",
    orderCode: INVOICE_UI_ORDER_CODE.so,
    price: 1460000,
    status: INVOICE_UI_STATUS.paid,
    dueDate: "2026-09-02",
  },
];
