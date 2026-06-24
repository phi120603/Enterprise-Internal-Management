import { type UserTableDto } from "../user";

export type DepartmentDtoStatus = "ACTIVE" | "CLOSED";

type DepartmentBaseDto = {
  id: string;
  departmentName: string;
  departmentStatus: DepartmentDtoStatus;
  departmentCode: string;
};

export type DepartmentTableDto = DepartmentBaseDto;

export type DepartmentDetailDto = DepartmentBaseDto & {
  departmentDescription: string;

  workingUsers: UserTableDto[];
};

export type DepartmentTablePerms = {
  canViewOnlyOwnDepartment: boolean;
  ownDepartmentId: string | null;
  canViewDetail: boolean;
  canCreate: boolean;
};

export type DepartmentDetailPerms = {
  canUpdate: boolean;
};

export type DepartmentTableDtoResponse = {
  departmentList: DepartmentTableDto[] | null;
  perms: DepartmentTablePerms;
};

export type DepartmentDetailDtoResponse = {
  department: DepartmentDetailDto;
  perms: DepartmentDetailPerms;
};

export type DepartmentCreateContextDtoResponse = {};

export type DepartmentUpdateContextDtoResponse = {
  department: DepartmentDetailDto;

  canUpdateStatus: boolean;
  isPermittedToUpdateStatus: boolean;
  isDepartmentNotEmpty: boolean;
};

export type DepartmentCreateDto = {
  departmentName: string;
  departmentCode: string;
  departmentDescription: string;
};

export type DepartmentUpdateDto = {
  departmentName: string;
  departmentDescription: string;

  isUpdatingStatus: boolean;
  departmentStatus: DepartmentDtoStatus;
};

export type UpdateDepartmentResponse = {
  id: string;

  statusUpdateApplied: boolean | null;
  statusWarningCode: string | null;
  statusWarningMessage: string | null;
};

export type DepartmentExportDto = DepartmentBaseDto;
