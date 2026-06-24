import {
  type DepartmentDetailDomain,
  type DepartmentTableDomain,
  DEPARTMENT_STATUS,
} from "./department.model";
import { type DepartmentExportDomain } from "./department.export";
import { DEPARTMENT_UI_STATUS } from "./department.ui";

export const mockDepartmentTable: DepartmentTableDomain[] = [
  {
    id: "1",
    code: "BOD",
    name: "Ban giám đốc",
    status: DEPARTMENT_STATUS.active,
    headName: "Phùng Minh A",
  },
  {
    id: "2",
    code: "RD",
    name: "R&D",
    status: DEPARTMENT_STATUS.active,
    headName: undefined,
  },
  {
    id: "3",
    code: "ACC",
    name: "Kế toán",
    status: DEPARTMENT_STATUS.active,
    headName: "Nguyễn Minh C",
  },
  {
    id: "4",
    code: "INV",
    name: "Kho",
    status: DEPARTMENT_STATUS.active,
    headName: "Nguyễn Minh C",
  },
  {
    id: "5",
    code: "SALE",
    name: "Kinh doanh",
    status: DEPARTMENT_STATUS.active,
    headName: "Phùng Minh A",
  },
];

export const mockDepartmentDetail: DepartmentDetailDomain = {
  id: "1",
  code: "BOD",
  name: "Ban giám đốc",
  description: "Board of Directors",
  status: DEPARTMENT_STATUS.active,
  headName: "Phùng Minh A",
  workingUsers: [],
};

export const mockDepartmentExport: DepartmentExportDomain[] = [
  {
    id: "1",
    name: "Ban giám đốc",
    status: DEPARTMENT_UI_STATUS.active,
    headName: "Phùng Minh A",
  },
  {
    id: "2",
    name: "R&D",
    status: DEPARTMENT_UI_STATUS.active,
    headName: undefined,
  },
  {
    id: "3",
    name: "Kế toán",
    status: DEPARTMENT_UI_STATUS.active,
    headName: "Nguyễn Minh C",
  },
  {
    id: "4",
    name: "Kho",
    status: DEPARTMENT_UI_STATUS.active,
    headName: "Nguyễn Minh C",
  },
  {
    id: "5",
    name: "Kinh doanh",
    status: DEPARTMENT_UI_STATUS.active,
    headName: "Phùng Minh A",
  },
];
