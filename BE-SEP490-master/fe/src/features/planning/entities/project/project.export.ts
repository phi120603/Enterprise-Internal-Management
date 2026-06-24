import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";
import { stripHtmlTags } from "@/lib";

const PROJECT_EXCEL_NAME = "Excel danh sach du an";

export type ProjectExportDomain = {
  id: string;
  name: string;
  createdTime: string;
  description: string;
};

const schema = createExcelSchema<ProjectExportDomain>();

const projectExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  name: {
    header: "Ten du an",
    required: true,
    width: 30,
  },

  createdTime: {
    header: "Ngay tao",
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
} satisfies ExcelSchema<ProjectExportDomain>);

export const projectExcelExportConfig = createExcelConfig<ProjectExportDomain>(
  projectExcelSchema,
  PROJECT_EXCEL_NAME,
);
