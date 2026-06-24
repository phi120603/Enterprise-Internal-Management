import {
  EXCEL_COLUMN_TYPE,
  type ExcelSchema,
  createExcelConfig,
  createExcelSchema,
} from "@/lib";
import {
  INVOICE_UI_STATUS,
  INVOICE_UI_ORDER_CODE,
  type InvoiceUiOrderCode,
  type InvoiceUiStatus,
} from "./invoice.ui";

const INVOICE_EXCEL_NAME = "Excel danh sách hóa đơn";

export type InvoiceExportDomain = {
  id: string;
  partner: string;
  orderCode: InvoiceUiOrderCode;
  price: number;
  status: InvoiceUiStatus;
  dueDate: string;
};

const schema = createExcelSchema<InvoiceExportDomain>();

const invoiceExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  partner: {
    header: "Đối tác",
    required: true,
    width: 25,
  },

  orderCode: {
    header: "Mã đơn hàng",
    required: true,
    options: Object.values(INVOICE_UI_ORDER_CODE),
    width: 15,
  },

  price: {
    header: "Số tiền",
    required: true,
    type: EXCEL_COLUMN_TYPE.number,
    width: 20,
  },

  status: {
    header: "Trạng thái",
    required: true,
    options: Object.values(INVOICE_UI_STATUS),
    width: 20,
  },

  dueDate: {
    header: "Ngày đến hạn",
    required: true,
    type: EXCEL_COLUMN_TYPE.date,
    width: 20,
  },
} satisfies ExcelSchema<InvoiceExportDomain>);

export const invoiceExcelExportConfig = createExcelConfig<InvoiceExportDomain>(
  invoiceExcelSchema,
  INVOICE_EXCEL_NAME,
);

export const invoiceExcelConfig = invoiceExcelExportConfig;
