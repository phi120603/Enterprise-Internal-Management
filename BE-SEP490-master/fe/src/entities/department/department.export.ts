import { createExcelConfig, createExcelSchema, type ExcelSchema } from "@/lib";
import { DEPARTMENT_UI_STATUS, type DepartmentUiStatus } from "./department.ui";

const DEPARTMENT_EXCEL_NAME = "Excel danh sách phòng ban";

export type DepartmentExportDomain = {
  id: string;
  name: string;
  status: DepartmentUiStatus;
  headName?: string;
};

const schema = createExcelSchema<DepartmentExportDomain>();

const departmentExcelSchema = schema({
  id: {
    header: "ID",
    required: true,
    width: 20,
  },

  name: {
    header: "Tên phòng ban",
    required: true,
    width: 25,
  },

  status: {
    header: "Trạng thái",
    required: true,
    options: Object.values(DEPARTMENT_UI_STATUS),
    width: 20,
  },

  headName: {
    header: "Tên trưởng phòng",
    width: 25,
  },
} satisfies ExcelSchema<DepartmentExportDomain>);

export const departmentExcelExportConfig =
  createExcelConfig<DepartmentExportDomain>(
    departmentExcelSchema,
    DEPARTMENT_EXCEL_NAME,
  );

export const departmentExcelConfig = departmentExcelExportConfig;
