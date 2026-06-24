import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import { wrapPlainTextInParagraphHtml } from "@/lib";

const PHASE_EXCEL_NAME = "Excel danh sach giai doan";
const TEMPLATE_PHASE_EXCEL_NAME = "Template excel danh sach giai doan";

export type PhaseImportFileRow = {
  name: string;
  description: string;
};

const schema = createExcelSchema<PhaseImportFileRow>();

const phaseExcelSchema = schema({
  name: {
    header: "Ten giai doan",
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
} satisfies ExcelSchema<PhaseImportFileRow>);

export const phaseExcelImportConfig = createExcelConfig<PhaseImportFileRow>(
  phaseExcelSchema,
  PHASE_EXCEL_NAME,
  TEMPLATE_PHASE_EXCEL_NAME,
);
