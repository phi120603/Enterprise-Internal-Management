import { type ExcelSchema, createExcelConfig, createExcelSchema } from "@/lib";

const TASK_EXCEL_NAME = "Excel danh sach nhiem vu";

export type TaskExportDomain = {
  id: string;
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

const schema = createExcelSchema<TaskExportDomain>();

const taskExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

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
} satisfies ExcelSchema<TaskExportDomain>);

export const taskExcelExportConfig = createExcelConfig<TaskExportDomain>(
  taskExcelSchema,
  TASK_EXCEL_NAME,
);
