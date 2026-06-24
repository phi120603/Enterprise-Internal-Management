import { type UserTableDomain } from "../user";

export const DEPARTMENT_STATUS = {
  active: "active",
  closed: "closed",
} as const;

export type DepartmentStatus =
  (typeof DEPARTMENT_STATUS)[keyof typeof DEPARTMENT_STATUS];

type DepartmentBase = {
  id: string;
  name: string;
  code: string;
  status: DepartmentStatus;
  headName?: string;
};

export type DepartmentTableDomain = DepartmentBase;

export type DepartmentDetailDomain = DepartmentBase & {
  description: string;
  workingUsers: UserTableDomain[];
};

export type DepartmentUpdateContextDomain = DepartmentDetailDomain & {
  canUpdateStatus: boolean;
  isPermittedToUpdateStatus: boolean;
  isDepartmentNotEmpty: boolean;
};

export type DepartmentCreateContextDomain = Record<string, never>;

export type DepartmentTablePermsDomain = {
  canViewOnlyOwnDepartment: boolean;
  ownDepartmentId: string | null;
  canViewDetail: boolean;
  canCreate: boolean;
};

export type DepartmentDetailPermsDomain = {
  canUpdate: boolean;
};

export type DepartmentTableResponseDomain = {
  departmentList: DepartmentTableDomain[] | null;
  perms: DepartmentTablePermsDomain;
};

export type DepartmentDetailResponseDomain = {
  department: DepartmentDetailDomain;
  perms: DepartmentDetailPermsDomain;
};
