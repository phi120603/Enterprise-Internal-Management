import { createExcelConfig, createExcelSchema, type ExcelSchema } from "@/lib";

const USER_EXCEL_NAME = "Excel danh sách nhân viên";

export type UserExportDomain = {
  id: string;
  name: string;
  status: string;
  departmentName: string;
  roleName: string;
};

const schema = createExcelSchema<UserExportDomain>();

const userExcelSchema = schema({
  name: {
    header: "Họ và tên",
    required: true,
    width: 25,
  },

  departmentName: {
    header: "Phòng ban",
    required: true,
    width: 24,
  },

  roleName: {
    header: "Chức vụ",
    required: true,
    width: 20,
  },

  status: {
    header: "Trạng thái",
    required: true,
    width: 18,
  },
} satisfies ExcelSchema<UserExportDomain>);

export const userExcelExportConfig = createExcelConfig<UserExportDomain>(
  userExcelSchema,
  USER_EXCEL_NAME,
);

export const userExcelConfig = userExcelExportConfig;
