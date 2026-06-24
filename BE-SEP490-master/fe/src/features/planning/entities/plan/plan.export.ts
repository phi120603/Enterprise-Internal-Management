import {
  // EXCEL_COLUMN_TYPE,
  type ExcelSchema,
  createExcelConfig,
  createExcelSchema,
} from "@/lib";
import { stripHtmlTags } from "@/lib";

const PLAN_EXCEL_NAME = "Excel danh sách kế hoạch";

export type PlanExportDomain = {
  id: string;
  name: string;
  startDate: string;
  dueDate: string;
  target: number;
  fullName: string;
  description: string;
};

const schema = createExcelSchema<PlanExportDomain>();

const planExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  name: {
    header: "Tên kế hoạch",
    required: true,
    width: 30,
  },

  startDate: {
    header: "Ngày bắt đầu",
    required: true,
    width: 20,
  },

  dueDate: {
    header: "Ngày kết thúc",
    required: true,
    width: 20,
  },

  target: {
    header: "Ngân sách",
    required: true,
    width: 20,
  },

  fullName: {
    header: "Người phụ trách",
    required: true,
    width: 25,
  },

  description: {
    header: "Mô tả",
    required: false,
    width: 50,
    map(value) {
      if (value == null) return "";
      return stripHtmlTags(typeof value === "string" ? value : String(value));
    },
  },
} satisfies ExcelSchema<PlanExportDomain>);

export const planExcelExportConfig = createExcelConfig<PlanExportDomain>(
  planExcelSchema,
  PLAN_EXCEL_NAME,
);
