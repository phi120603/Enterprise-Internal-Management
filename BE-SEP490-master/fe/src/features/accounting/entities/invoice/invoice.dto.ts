export type InvoiceDtoOrderCode = "SO" | "PO";

export type InvoiceDtoStatus = "PAID" | "UNPAID";

type InvoiceBaseDto = {
  id: string;
  partnerName: string;
  orderCode: InvoiceDtoOrderCode;
  amount: number;
  status: InvoiceDtoStatus;
  dueDate: string; // ISO string
};

export type InvoiceTableDto = InvoiceBaseDto;

export type InvoiceDetailDto = InvoiceBaseDto;

export type InvoiceCreateDto = {
  partnerName: string;
  orderCode: InvoiceDtoOrderCode;
  amount: number;
  dueDate: string;
};

export type InvoiceUpdateDto = {
  partnerName: string;
  orderCode: InvoiceDtoOrderCode;
  amount: number;
  dueDate: string;
};

export type InvoiceBulkCreateDto = {
  partnerName: string;
  orderCode: InvoiceDtoOrderCode;
  amount: number;
  dueDate: string;
};

export type InvoiceExportDto = InvoiceBaseDto;
