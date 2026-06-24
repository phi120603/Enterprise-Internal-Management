import { type UserTableUi } from "../user";

export const DEPARTMENT_UI_STATUS = {
  active: "Hoạt động",
  closed: "Ngừng hoạt động",
} as const;

export type DepartmentUiStatus =
  (typeof DEPARTMENT_UI_STATUS)[keyof typeof DEPARTMENT_UI_STATUS];

type DepartmentBaseUi = {
  id: string;
  name: string;
  code: string;
  status: DepartmentUiStatus;
};

export type DepartmentTableUi = DepartmentBaseUi;

export type DepartmentDetailUi = DepartmentBaseUi & {
  description: string;
  workingUsers: UserTableUi[];
};
