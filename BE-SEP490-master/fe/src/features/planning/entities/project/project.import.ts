import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import { wrapPlainTextInParagraphHtml } from "@/lib";

const PROJECT_EXCEL_NAME = "Excel danh sach du an";
const TEMPLATE_PROJECT_EXCEL_NAME = "Template excel danh sach du an";

export type ProjectImportFileRow = {
  name: string;
  description: string;
};

const schema = createExcelSchema<ProjectImportFileRow>();

const projectExcelSchema = schema({
  name: {
    header: "Ten du an",
    required: true,
    width: 30,
  },

  description: {
    header: "Mo ta",
    required: false,
    defaultValue: "",
    width: 50,
    map(value) {
      if (value == null) return "";
      const text = typeof value === "string" ? value : String(value);
      return wrapPlainTextInParagraphHtml(text);
    },
  },
} satisfies ExcelSchema<ProjectImportFileRow>);

export const projectExcelImportConfig = createExcelConfig<ProjectImportFileRow>(
  projectExcelSchema,
  PROJECT_EXCEL_NAME,
  TEMPLATE_PROJECT_EXCEL_NAME,
);
