import { createExcelConfig, createExcelSchema, type ExcelSchema } from "@/lib";
// import { type DepartmentRole } from "./user.model";

const USER_IMPORT_EXCEL_NAME = "Excel nhập danh sách nhân viên";
const TEMPLATE_USER_IMPORT_EXCEL_NAME =
  "Template excel nhập danh sách nhân viên";

export type UserImportFileRow = {
  userName: string;
  fullName: string;
  citizenId: string;
  email: string;
  address: string;
  phoneNumber: string;
};

const schema = createExcelSchema<UserImportFileRow>();

const userImportSchema = schema({
  userName: {
    header: "Tên đăng nhập",
    required: true,
    width: 20,
  },

  fullName: {
    header: "Họ và tên",
    required: true,
    width: 25,
  },

  citizenId: {
    header: "CCCD",
    required: true,
    width: 20,
  },

  email: {
    header: "Email",
    required: true,
    width: 30,
  },

  address: {
    header: "Địa chỉ",
    required: true,
    width: 35,
  },

  phoneNumber: {
    header: "Số điện thoại",
    required: true,
    width: 20,
  },
} satisfies ExcelSchema<UserImportFileRow>);

export const userExcelImportConfig = createExcelConfig<UserImportFileRow>(
  userImportSchema,
  USER_IMPORT_EXCEL_NAME,
  TEMPLATE_USER_IMPORT_EXCEL_NAME,
);
