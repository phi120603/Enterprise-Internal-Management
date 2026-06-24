import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import { stripHtmlTags } from "@/lib";

const PHASE_EXCEL_NAME = "Excel danh sach giai doan";

export type PhaseExportDomain = {
  id: string;
  name: string;
  status: string;
  description: string;
};

const schema = createExcelSchema<PhaseExportDomain>();

const phaseExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  name: {
    header: "Ten giai doan",
    required: true,
    width: 30,
  },

  status: {
    header: "Trang thai",
    required: true,
    width: 20,
  },

  description: {
    header: "Mo ta",
    required: false,
    width: 50,
    map(value) {
      if (value == null) return "";
      return stripHtmlTags(typeof value === "string" ? value : String(value));
    },
  },
} satisfies ExcelSchema<PhaseExportDomain>);

export const phaseExcelExportConfig = createExcelConfig<PhaseExportDomain>(
  phaseExcelSchema,
  PHASE_EXCEL_NAME,
);
