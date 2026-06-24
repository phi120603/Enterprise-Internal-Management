import {
  EXCEL_COLUMN_TYPE,
  createExcelConfig,
  createExcelSchema,
  type ExcelSchema,
} from "@/lib";

const UNC_IMPORT_EXCEL_NAME = "Excel nhập danh sách UNC";
const TEMPLATE_UNC_IMPORT_EXCEL_NAME = "Template excel nhập danh sách UNC";

export type UncImportFileRow = {
  code: string;
  amount: number;
  processedDate: string;
};

const schema = createExcelSchema<UncImportFileRow>();

const uncImportSchema = schema({
  code: {
    header: "Mã UNC",
    required: true,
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
} satisfies ExcelSchema<UncImportFileRow>);

export const uncExcelImportConfig = createExcelConfig<UncImportFileRow>(
  uncImportSchema,
  UNC_IMPORT_EXCEL_NAME,
  TEMPLATE_UNC_IMPORT_EXCEL_NAME,
);
