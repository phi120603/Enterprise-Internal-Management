import { DEPARTMENT_STATUS, type DepartmentStatus } from "./department.model";
import { DEPARTMENT_UI_STATUS, type DepartmentUiStatus } from "./department.ui";
import { type DepartmentDtoStatus } from "./department.dto";

export const DEPARTMENT_STATUS_DTO_TO_DOMAIN: Record<
  DepartmentDtoStatus,
  DepartmentStatus
> = {
  ACTIVE: DEPARTMENT_STATUS.active,
  CLOSED: DEPARTMENT_STATUS.closed,
};

export const DEPARTMENT_STATUS_DOMAIN_TO_DTO: Record<
  DepartmentStatus,
  DepartmentDtoStatus
> = {
  [DEPARTMENT_STATUS.active]: "ACTIVE",
  [DEPARTMENT_STATUS.closed]: "CLOSED",
};

export const DEPARTMENT_STATUS_DOMAIN_TO_UI: Record<
  DepartmentStatus,
  DepartmentUiStatus
> = {
  [DEPARTMENT_STATUS.active]: DEPARTMENT_UI_STATUS.active,
  [DEPARTMENT_STATUS.closed]: DEPARTMENT_UI_STATUS.closed,
};

export const DEPARTMENT_STATUS_UI_TO_DOMAIN: Record<
  DepartmentUiStatus,
  DepartmentStatus
> = {
  [DEPARTMENT_UI_STATUS.active]: DEPARTMENT_STATUS.active,
  [DEPARTMENT_UI_STATUS.closed]: DEPARTMENT_STATUS.closed,
};
