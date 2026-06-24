import {
  EXCEL_COLUMN_TYPE,
  createExcelConfig,
  createExcelSchema,
  type ExcelSchema,
} from "@/lib";
import { INVOICE_UI_ORDER_CODE, type InvoiceUiOrderCode } from "./invoice.ui";

const INVOICE_IMPORT_EXCEL_NAME = "Excel nhập danh sách hóa đơn";
const TEMPLATE_INVOICE_IMPORT_EXCEL_NAME =
  "Template excel nhập danh sách hóa đơn";

export type InvoiceImportFileRow = {
  partner: string;
  orderCode: InvoiceUiOrderCode;
  price: number;
  dueDate: string;
};

const schema = createExcelSchema<InvoiceImportFileRow>();

const invoiceImportSchema = schema({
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

  dueDate: {
    header: "Ngày đến hạn",
    required: true,
    type: EXCEL_COLUMN_TYPE.date,
    width: 20,
  },
} satisfies ExcelSchema<InvoiceImportFileRow>);

export const invoiceExcelImportConfig = createExcelConfig<InvoiceImportFileRow>(
  invoiceImportSchema,
  INVOICE_IMPORT_EXCEL_NAME,
  TEMPLATE_INVOICE_IMPORT_EXCEL_NAME,
);
