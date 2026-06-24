import {
  type InvoiceBulkCreateDto,
  type InvoiceTableDto,
  type InvoiceDetailDto,
  type InvoiceCreateDto,
  type InvoiceExportDto,
  type InvoiceUpdateDto,
} from "./invoice.dto";
import {
  type InvoiceDetailDomain,
  type InvoiceTableDomain,
} from "./invoice.model";
import { type InvoiceExportDomain } from "./invoice.export";
import { type InvoiceImportFileRow } from "./invoice.import";
import {
  type InvoiceTableUi,
  type InvoiceDetailUi,
  type InvoiceUiOrderCode,
  type InvoiceUiStatus,
} from "./invoice.ui";
import {
  type InvoiceFormData,
  type InvoiceFormSavedData,
} from "./invoice.form";
import { type InvoiceRow } from "./invoice.row";
import { formatDateISOToVN, formatVnd, assertMapped } from "@/utils";
import {
  INVOICE_ORDER_CODE_DOMAIN_TO_DTO,
  INVOICE_ORDER_CODE_DOMAIN_TO_UI,
  INVOICE_ORDER_CODE_DTO_TO_DOMAIN,
  INVOICE_ORDER_CODE_UI_TO_DOMAIN,
} from "./invoice.orderCode.map";
import {
  INVOICE_STATUS_DOMAIN_TO_UI,
  INVOICE_STATUS_DTO_TO_DOMAIN,
} from "./invoice.status.map";

/* DTO → Domain */
export function mapInvoiceTableDtoToDomain(
  dto: InvoiceTableDto,
): InvoiceTableDomain {
  const orderCode = assertMapped(
    INVOICE_ORDER_CODE_DTO_TO_DOMAIN[dto.orderCode],
    `Unknown invoice order code from DTO: ${dto.orderCode}`,
  );
  const status = assertMapped(
    INVOICE_STATUS_DTO_TO_DOMAIN[dto.status],
    `Unknown invoice status from DTO: ${dto.status}`,
  );

  return {
    id: dto.id,
    partner: dto.partnerName,
    orderCode,
    price: dto.amount,
    status,
    dueDate: dto.dueDate,
  };
}

export function mapInvoiceDetailDtoToDomain(
  dto: InvoiceDetailDto,
): InvoiceDetailDomain {
  const orderCode = assertMapped(
    INVOICE_ORDER_CODE_DTO_TO_DOMAIN[dto.orderCode],
    `Unknown invoice order code from DTO: ${dto.orderCode}`,
  );
  const status = assertMapped(
    INVOICE_STATUS_DTO_TO_DOMAIN[dto.status],
    `Unknown invoice status from DTO: ${dto.status}`,
  );

  return {
    id: dto.id,
    partner: dto.partnerName,
    orderCode,
    price: dto.amount,
    status,
    dueDate: dto.dueDate,
  };
}

/* Domain → UI */
export function mapInvoiceTableDomainToUi(
  invoice: InvoiceTableDomain,
): InvoiceTableUi {
  const orderCode = assertMapped(
    INVOICE_ORDER_CODE_DOMAIN_TO_UI[invoice.orderCode],
    `Unknown invoice domain order code: ${invoice.orderCode}`,
  );
  const status = assertMapped(
    INVOICE_STATUS_DOMAIN_TO_UI[invoice.status],
    `Unknown invoice domain status: ${invoice.status}`,
  );

  return {
    id: invoice.id,
    partnerName: invoice.partner,
    orderCode,
    amount: formatVnd(invoice.price),
    status,
    dueDate: formatDateISOToVN(invoice.dueDate),
  };
}

export function mapInvoiceDetailDomainToUi(
  invoice: InvoiceDetailDomain,
): InvoiceDetailUi {
  const orderCode = assertMapped(
    INVOICE_ORDER_CODE_DOMAIN_TO_UI[invoice.orderCode],
    `Unknown invoice domain order code: ${invoice.orderCode}`,
  );
  const status = assertMapped(
    INVOICE_STATUS_DOMAIN_TO_UI[invoice.status],
    `Unknown invoice domain status: ${invoice.status}`,
  );

  return {
    id: invoice.id,
    partnerName: invoice.partner,
    orderCode,
    amount: formatVnd(invoice.price),
    status,
    dueDate: formatDateISOToVN(invoice.dueDate),
  };
}

/* Domain → FormData */
export function mapInvoiceDomainToForm(
  invoice: InvoiceDetailDomain,
): InvoiceFormData {
  return {
    partner: invoice.partner,
    orderCode: invoice.orderCode,
    price: invoice.price,
    dueDate: invoice.dueDate,
  };
}
/* FormData → DTO */
export function mapInvoiceFormToCreateDto(
  data: InvoiceFormData,
): InvoiceCreateDto {
  const orderCode = assertMapped(
    INVOICE_ORDER_CODE_DOMAIN_TO_DTO[data.orderCode],
    `Unknown invoice domain order code: ${data.orderCode}`,
  );

  return {
    partnerName: data.partner,
    orderCode,
    amount: data.price,
    dueDate: data.dueDate,
  };
}

export function mapInvoiceFormToUpdateDto(
  data: InvoiceFormData,
): InvoiceUpdateDto {
  const orderCode = assertMapped(
    INVOICE_ORDER_CODE_DOMAIN_TO_DTO[data.orderCode],
    `Unknown invoice domain order code: ${data.orderCode}`,
  );

  return {
    partnerName: data.partner,
    orderCode,
    amount: data.price,
    dueDate: data.dueDate,
  };
}

/* DTO → Domain (Export) */
export function mapInvoiceExportDtoToDomain(
  dto: InvoiceExportDto,
): InvoiceExportDomain {
  const domainOrderCode = assertMapped(
    INVOICE_ORDER_CODE_DTO_TO_DOMAIN[dto.orderCode],
    `Unknown invoice order code from export DTO: ${dto.orderCode}`,
  );
  const domainStatus = assertMapped(
    INVOICE_STATUS_DTO_TO_DOMAIN[dto.status],
    `Unknown invoice status from export DTO: ${dto.status}`,
  );

  const uiOrderCode: InvoiceUiOrderCode = assertMapped(
    INVOICE_ORDER_CODE_DOMAIN_TO_UI[domainOrderCode],
    `Missing UI mapping for order code: ${domainOrderCode}`,
  );
  const uiStatus: InvoiceUiStatus = assertMapped(
    INVOICE_STATUS_DOMAIN_TO_UI[domainStatus],
    `Missing UI mapping for status: ${domainStatus}`,
  );

  return {
    id: dto.id,
    partner: dto.partnerName,
    orderCode: uiOrderCode,
    price: dto.amount,
    status: uiStatus,
    dueDate: dto.dueDate,
  };
}

export function mapInvoiceRowToBulkCreateDto(
  invoice: InvoiceRow,
): InvoiceBulkCreateDto {
  const domainOrderCode = assertMapped(
    INVOICE_ORDER_CODE_UI_TO_DOMAIN[invoice.orderCode],
    `Unknown invoice UI order code: ${invoice.orderCode}`,
  );

  const dtoOrderCode = assertMapped(
    INVOICE_ORDER_CODE_DOMAIN_TO_DTO[domainOrderCode],
    `Unknown invoice domain order code: ${domainOrderCode}`,
  );

  return {
    partnerName: invoice.partner,
    orderCode: dtoOrderCode,
    amount: invoice.price,
    dueDate: invoice.dueDate,
  };
}

export function mapInvoiceImportFileRowToRow(
  row: InvoiceImportFileRow,
): InvoiceRow {
  return {
    ...row,
  };
}

/* FormData <-> SavedData */
export function mapInvoiceFormToSavedData(
  form: InvoiceFormData,
): InvoiceFormSavedData {
  return {
    partner: form.partner,
    orderCode: form.orderCode,
    price: form.price,
    dueDate: form.dueDate,
  };
}

export function mapInvoiceSavedFormToData(
  saved: InvoiceFormSavedData,
): InvoiceFormData {
  return { ...saved };
}
