import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const EXECUTION_EXCEL_NAME = "Excel danh sach lan thuc hien";

export type ExecutionExportDomain = {
  id: string;
  name: string;
  progress: number;
  startDate: string;
  dueDate: string;
  note: string;
  assignee: string;
};

const schema = createExcelSchema<ExecutionExportDomain>();

const executionExcelSchema = schema({
  id: { header: "ID", required: true, width: 20 },
  name: { header: "Ten lan thuc hien", required: true, width: 30 },
  progress: { header: "Tien do", required: true, width: 15 },
  startDate: {
    header: "Ngay bat dau",
    required: true,
    width: 20,
  },
  dueDate: { header: "Ngay ket thuc", required: true, width: 20 },
  note: { header: "Ghi chu", required: false, width: 40 },
  assignee: { header: "Nguoi phu trach", required: true, width: 25 },
} satisfies ExcelSchema<ExecutionExportDomain>);

export const executionExcelExportConfig =
  createExcelConfig<ExecutionExportDomain>(
    executionExcelSchema,
    EXECUTION_EXCEL_NAME,
  );
