import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const EXECUTION_EXCEL_NAME = "Excel danh sach lan thuc hien";
const TEMPLATE_EXECUTION_EXCEL_NAME = "Template excel danh sach lan thuc hien";

export type ExecutionImportFileRow = {
  name: string;
  progress: number;
  startDate: string;
  dueDate: string;
  note: string;
  assignee: string;
};

const schema = createExcelSchema<ExecutionImportFileRow>();

const executionExcelSchema = schema({
  name: { header: "Ten lan thuc hien", required: true, width: 30 },
  progress: { header: "Tien do", required: true, width: 15 },
  startDate: {
    header: "Ngay bat dau",
    required: true,
    width: 20,
  },
  dueDate: { header: "Ngay ket thuc", required: true, width: 20 },
  note: { header: "Ghi chu", required: false, defaultValue: "", width: 40 },
  assignee: { header: "Nguoi phu trach", required: true, width: 25 },
} satisfies ExcelSchema<ExecutionImportFileRow>);

export const executionExcelImportConfig =
  createExcelConfig<ExecutionImportFileRow>(
    executionExcelSchema,
    EXECUTION_EXCEL_NAME,
    TEMPLATE_EXECUTION_EXCEL_NAME,
  );
