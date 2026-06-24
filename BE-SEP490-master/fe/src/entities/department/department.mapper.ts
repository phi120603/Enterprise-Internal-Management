import {
  type DepartmentTableDto,
  type DepartmentDetailDto,
  type DepartmentExportDto,
  type DepartmentCreateDto,
  type DepartmentUpdateDto,
  type DepartmentTableDtoResponse,
  type DepartmentDetailDtoResponse,
  type DepartmentCreateContextDtoResponse,
  type DepartmentUpdateContextDtoResponse,
} from "./department.dto";
import { mapUserTableDomainToUi, mapUserTableDtoToDomain } from "../user";
import {
  type DepartmentDetailDomain,
  type DepartmentTableDomain,
  type DepartmentTableResponseDomain,
  type DepartmentDetailResponseDomain,
  type DepartmentCreateContextDomain,
  type DepartmentUpdateContextDomain,
} from "./department.model";
import { type DepartmentExportDomain } from "./department.export";
import {
  type DepartmentTableUi,
  type DepartmentDetailUi,
  type DepartmentUiStatus,
} from "./department.ui";
import { type DepartmentFormData } from "./department.form";
import { assertMapped } from "@/utils";
import {
  DEPARTMENT_STATUS_DTO_TO_DOMAIN,
  DEPARTMENT_STATUS_DOMAIN_TO_UI,
  DEPARTMENT_STATUS_DOMAIN_TO_DTO,
} from "./department.status.map";

/* DTO → Domain */
export function mapDepartmentTableDtoToDomain(
  dto: DepartmentTableDto,
): DepartmentTableDomain {
  const status = assertMapped(
    DEPARTMENT_STATUS_DTO_TO_DOMAIN[dto.departmentStatus],
    `Unknown department status from DTO: ${dto.departmentStatus}`,
  );

  return {
    id: dto.id,
    name: dto.departmentName,
    code: dto.departmentCode,
    status,
  };
}

export function mapDepartmentTableResponseDtoToDomain(
  dto: DepartmentTableDtoResponse,
): DepartmentTableResponseDomain {
  return {
    departmentList: dto.departmentList
      ? dto.departmentList.map(mapDepartmentTableDtoToDomain)
      : null,
    perms: dto.perms,
  };
}

export function mapDepartmentDetailResponseDtoToDomain(
  dto: DepartmentDetailDtoResponse,
): DepartmentDetailResponseDomain {
  return {
    department: mapDepartmentDetailDtoToDomain(dto.department),
    perms: dto.perms,
  };
}

export function mapDepartmentDetailDtoToDomain(
  dto: DepartmentDetailDto,
): DepartmentDetailDomain {
  const status = assertMapped(
    DEPARTMENT_STATUS_DTO_TO_DOMAIN[dto.departmentStatus],
    `Unknown department status from DTO: ${dto.departmentStatus}`,
  );

  return {
    id: dto.id,
    name: dto.departmentName,
    code: dto.departmentCode,
    description: dto.departmentDescription,
    status,
    workingUsers: dto.workingUsers.map(mapUserTableDtoToDomain),
  };
}

/* Domain → UI */
export function mapDepartmentTableDomainToUi(
  department: DepartmentTableDomain,
): DepartmentTableUi {
  const status = assertMapped(
    DEPARTMENT_STATUS_DOMAIN_TO_UI[department.status],
    `Unknown department domain status: ${department.status}`,
  );

  return {
    id: department.id,
    name: department.name,
    code: department.code,
    status,
  };
}

export function mapDepartmentDetailDomainToUi(
  department: DepartmentDetailDomain,
): DepartmentDetailUi {
  const status = assertMapped(
    DEPARTMENT_STATUS_DOMAIN_TO_UI[department.status],
    `Unknown department domain status: ${department.status}`,
  );

  return {
    id: department.id,
    name: department.name,
    code: department.code,
    description: department.description,
    status,
    workingUsers: department.workingUsers.map(mapUserTableDomainToUi),
  };
}

/* Domain → FormData */
export function mapDepartmentDomainToForm(
  department: DepartmentDetailDomain,
): DepartmentFormData {
  return {
    name: department.name,
    code: department.code,
    description: department.description,
    status: department.status,
  };
}

/* FormData → DTO */
export function mapDepartmentFormToCreateDto(
  data: DepartmentFormData,
): DepartmentCreateDto {
  return {
    departmentName: data.name,
    departmentCode: data.code,
    departmentDescription: data.description,
  };
}

export function mapDepartmentFormToUpdateDto(
  data: DepartmentFormData,
): DepartmentUpdateDto {
  const departmentStatus = assertMapped(
    DEPARTMENT_STATUS_DOMAIN_TO_DTO[data.status],
    `Unknown department domain status: ${data.status}`,
  );

  return {
    departmentName: data.name,
    departmentDescription: data.description,
    isUpdatingStatus: false,
    departmentStatus,
  };
}

export function mapDepartmentFormToUpdateDtoWithOriginalStatus(
  data: DepartmentFormData,
  originalStatus: DepartmentFormData["status"],
): DepartmentUpdateDto {
  const dto = mapDepartmentFormToUpdateDto(data);
  const originalStatusDto = DEPARTMENT_STATUS_DOMAIN_TO_DTO[originalStatus];

  return {
    ...dto,
    isUpdatingStatus: originalStatusDto !== dto.departmentStatus,
  };
}

/* DTO → Domain (Context) */
export function mapDepartmentCreateContextDtoToDomain(
  _dto: DepartmentCreateContextDtoResponse,
): DepartmentCreateContextDomain {
  return {};
}

export function mapDepartmentUpdateContextDtoToDomain(
  dto: DepartmentUpdateContextDtoResponse,
): DepartmentUpdateContextDomain {
  const department = mapDepartmentDetailDtoToDomain(dto.department);

  return {
    ...department,
    canUpdateStatus: dto.canUpdateStatus,
    isPermittedToUpdateStatus: dto.isPermittedToUpdateStatus,
    isDepartmentNotEmpty: dto.isDepartmentNotEmpty,
  };
}

/* DTO → Domain (Export) */
export function mapDepartmentExportDtoToDomain(
  dto: DepartmentExportDto,
): DepartmentExportDomain {
  const domainStatus = assertMapped(
    DEPARTMENT_STATUS_DTO_TO_DOMAIN[dto.departmentStatus],
    `Unknown department export status: ${dto.departmentStatus}`,
  );

  const uiStatus: DepartmentUiStatus = assertMapped(
    DEPARTMENT_STATUS_DOMAIN_TO_UI[domainStatus],
    `Missing UI mapping for department status: ${domainStatus}`,
  );

  return {
    id: dto.id,
    name: dto.departmentName,
    status: uiStatus,
  };
}
