import {
  // EXCEL_COLUMN_TYPE,
  type ExcelSchema,
  createExcelConfig,
  createExcelSchema,
} from "@/lib";
import { wrapPlainTextInParagraphHtml } from "@/lib";

const PLAN_EXCEL_NAME = "Excel danh sách kế hoạch";
const TEMPLATE_PLAN_EXCEL_NAME = "Template excel danh sách kế hoạch";

export type PlanImportFileRow = {
  name: string;
  description: string;
};

const schema = createExcelSchema<PlanImportFileRow>();

const planExcelSchema = schema({
  name: {
    header: "Tên kế hoạch",
    required: true,
    width: 30,
  },

  description: {
    header: "Mô tả",
    required: false,
    defaultValue: "",
    width: 50,
    map(value) {
      if (value == null) return "";
      const text = typeof value === "string" ? value : String(value);
      return wrapPlainTextInParagraphHtml(text);
    },
  },
} satisfies ExcelSchema<PlanImportFileRow>);

export const planExcelImportConfig = createExcelConfig<PlanImportFileRow>(
  planExcelSchema,
  PLAN_EXCEL_NAME,
  TEMPLATE_PLAN_EXCEL_NAME,
);
