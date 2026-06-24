import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const TASK_EXCEL_NAME = "Excel danh sach nhiem vu";
const TEMPLATE_TASK_EXCEL_NAME = "Template excel danh sach nhiem vu";

export type TaskImportFileRow = {
  name: string;
  type: string;
  status: string;
  startDate: string;
  dueDate: string;
  plannedValue: number;
  plannedQuantity: number;
  progress: number;
  executions: number;
};

const schema = createExcelSchema<TaskImportFileRow>();

const taskExcelSchema = schema({
  name: {
    header: "Ten nhiem vu",
    required: true,
    width: 30,
  },

  type: {
    header: "Loai nhiem vu",
    required: true,
    width: 20,
  },

  status: {
    header: "Trang thai",
    required: true,
    width: 20,
  },

  startDate: {
    header: "Ngay bat dau",
    required: true,
    width: 20,
  },

  dueDate: {
    header: "Ngay ket thuc",
    required: true,
    width: 20,
  },

  plannedValue: {
    header: "Gia tri ke hoach",
    required: true,
    width: 20,
  },

  plannedQuantity: {
    header: "So luong ke hoach",
    required: true,
    width: 20,
  },

  progress: {
    header: "Tien do",
    required: true,
    width: 15,
  },

  executions: {
    header: "So lan thuc hien",
    required: true,
    width: 18,
  },
} satisfies ExcelSchema<TaskImportFileRow>);

export const taskExcelImportConfig = createExcelConfig<TaskImportFileRow>(
  taskExcelSchema,
  TASK_EXCEL_NAME,
  TEMPLATE_TASK_EXCEL_NAME,
);
