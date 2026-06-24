import {
  EXCEL_COLUMN_TYPE,
  createExcelConfig,
  createExcelSchema,
  type ExcelSchema,
} from "@/lib";

const UNC_EXCEL_NAME = "Excel danh sách UNC";

export type UncExportDomain = {
  id: string;
  code: string;
  createdDate: string; // formatted vi-VN date
  amount: number; // formatted currency
  processedDate: string; // formatted vi-VN date
};

const schema = createExcelSchema<UncExportDomain>();

const uncExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  code: {
    header: "Mã UNC",
    required: true,
    width: 20,
  },

  createdDate: {
    header: "Ngày tạo",
    required: true,
    type: EXCEL_COLUMN_TYPE.date,
    width: 20,
  },

  amount: {
    header: "Số tiền",
    required: true,
    type: EXCEL_COLUMN_TYPE.number,
    width: 20,
  },

  processedDate: {
    header: "Ngày xử lý",
    required: true,
    type: EXCEL_COLUMN_TYPE.date,
    width: 20,
  },
} satisfies ExcelSchema<UncExportDomain>);

export const uncExcelExportConfig = createExcelConfig<UncExportDomain>(
  uncExcelSchema,
  UNC_EXCEL_NAME,
);

export const uncExcelConfig = uncExcelExportConfig;
