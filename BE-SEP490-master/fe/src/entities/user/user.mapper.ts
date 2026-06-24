import {
  type UserTableDto,
  type UserBulkCreateDto,
  type UserBulkCreateStaffDto,
  type UserDetailDto,
  type UserCreateDto,
  type UserCreateStaffDto,
  type UserExportDto,
  type UserUpdateDto,
  type UserDepartmentDto,
  type UserCreateContextDtoResponse,
  type UserUpdateContextDtoResponse,
} from "./user.dto";
import {
  type DepartmentRole,
  type UserDetailDomain,
  type UserDetailResponseDomain,
  type UserTableDomain,
  type UserDepartmentDomain,
  type UserCreateContextDomain,
  type UserUpdateContextDomain,
} from "./user.model";
import { mapRoleDtoToDomain } from "../role";
import { type UserExportDomain } from "./user.export";
import { type UserImportFileRow } from "./user.import";
import {
  type UserTableUi,
  type UserDetailUi,
  type DepartmentUIRole,
} from "./user.ui";
import { type UserFormData, type UserFormSavedData } from "./user.form";
import { type UserRow } from "./user.row";

import { assertMapped } from "@/utils";
import {
  USER_STATUS_DTO_TO_DOMAIN,
  USER_STATUS_DOMAIN_TO_UI,
  USER_STATUS_DOMAIN_TO_DTO,
} from "./user.status.map";

function mapDepartmentRoleDtoToDomain(dto: {
  departmentId: UserTableDto["departmentId"];
  departmentName: UserTableDto["departmentName"];
  roleId: UserTableDto["roleId"];
  roleName: UserTableDto["roleName"];
}): DepartmentRole[] {
  return [
    {
      departmentId: dto.departmentId,
      roleId: dto.roleId,
      departmentName: dto.departmentName,
      roleName: dto.roleName,
    },
  ];
}

function mapDepartmentRolesDomainToUi(
  roles: DepartmentRole[],
): DepartmentUIRole[] {
  return roles.map((role) => ({
    departmentId: role.departmentId,
    departmentName: role.departmentName,
    roleId: role.roleId,
    roleName: role.roleName,
  }));
}

/* DTO → Domain */
export function mapUserTableDtoToDomain(dto: UserTableDto): UserTableDomain {
  const status = assertMapped(
    USER_STATUS_DTO_TO_DOMAIN[dto.userStatus],
    `Unknown user status from DTO: ${dto.userStatus}`,
  );
  const tableName =
    (
      dto as {
        fullName?: string;
        userName?: string;
      }
    ).fullName ??
    (
      dto as {
        fullName?: string;
        userName?: string;
      }
    ).userName ??
    "";

  return {
    id: dto.id ?? "",
    userName: tableName,
    name: tableName,
    status,
    departmentRoles: mapDepartmentRoleDtoToDomain(dto),
  };
}

export function mapUserDetailDtoToDomain(
  dto: UserDetailDto,
  id?: string,
): UserDetailDomain {
  const status = assertMapped(
    USER_STATUS_DTO_TO_DOMAIN[dto.userStatus],
    `Unknown user status from DTO: ${dto.userStatus}`,
  );

  return {
    id: id ?? dto.id ?? "",
    userName: dto.userName,
    fullName: dto.fullName,
    email: dto.email,
    name: dto.userName,
    address: dto.address,
    phone: dto.phoneNumber,
    citizenId: dto.citizenId,
    imageUrl: dto.imageUrl,
    status,
    departmentRoles: mapDepartmentRoleDtoToDomain(dto),
    departmentId: dto.departmentId,
  };
}

export function mapUserDetailResponseDtoToDomain(
  dto: import("./user.dto").UserDetailDtoResponse,
  id?: string,
): UserDetailResponseDomain {
  return {
    user: mapUserDetailDtoToDomain(dto.user, id),
    perms: dto.perms,
  };
}

/* Domain → UI */
export function mapUserTableDomainToUi(user: UserTableDomain): UserTableUi {
  const status = assertMapped(
    USER_STATUS_DOMAIN_TO_UI[user.status],
    `Unknown user domain status: ${user.status}`,
  );

  const domainRoles = mapDepartmentRolesDomainToUi(user.departmentRoles);
  const primaryRole = domainRoles[0];

  return {
    id: user.id,
    name: user.name,
    status,
    department: primaryRole?.departmentName ?? "",
    role: primaryRole?.roleName ?? "",
    departmentRoles: domainRoles,
  };
}

export function mapUserDetailDomainToUi(user: UserDetailDomain): UserDetailUi {
  const status = assertMapped(
    USER_STATUS_DOMAIN_TO_UI[user.status],
    `Unknown user domain status: ${user.status}`,
  );
  const domainRoles = mapDepartmentRolesDomainToUi(user.departmentRoles);
  const primaryRole = domainRoles[0];

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    name: user.name,
    address: user.address,
    phone: user.phone,
    citizenId: user.citizenId,
    imageUrl: user.imageUrl,
    status,
    department: primaryRole?.departmentName ?? "",
    role: primaryRole?.roleName ?? "",
    departmentRoles: domainRoles,
  };
}

/* Domain → FormData */
export function mapUserDomainToForm(user: UserDetailDomain): UserFormData {
  return {
    userName: user.userName,
    fullName: user.fullName,
    citizenId: user.citizenId,
    email: user.email,
    address: user.address ?? "",
    phone: user.phone,
    departmentRoles: user.departmentRoles,
    userStatus: user.status,
  };
}

/* FormData → DTO */
export function mapUserFormToCreateDto(
  data: UserFormData,
  password: string,
  createScopeOwnDepartmentOnly: boolean,
): UserCreateDto | UserCreateStaffDto {
  const primaryRole = data.departmentRoles[0];

  const base = {
    userName: data.userName,
    fullName: data.fullName,
    citizenId: data.citizenId,
    email: data.email,
    address: data.address,
    phoneNumber: data.phone,
    password,
    departmentCode: primaryRole.departmentId,
  };

  if (createScopeOwnDepartmentOnly) return base;
  return { ...base, codeRole: primaryRole.roleId };
}

export function mapUserFormToUpdateDto(data: UserFormData): UserUpdateDto {
  const primaryRole = data.departmentRoles[0];
  const statusMap = USER_STATUS_DOMAIN_TO_DTO;
  const currentStatus = statusMap[data.userStatus as keyof typeof statusMap];

  return {
    userName: data.userName,
    fullName: data.fullName,
    citizenId: data.citizenId,
    email: data.email,
    address: data.address,
    phoneNumber: data.phone,
    departmentCode: primaryRole.departmentId,
    roleCode: primaryRole.roleId,
    isUpdatingStatus: false,
    userStatus: currentStatus,
  };
}

export function mapUserFormToUpdateDtoWithOriginalStatus(
  data: UserFormData,
  originalStatus: UserFormData["userStatus"],
): UserUpdateDto {
  const dto = mapUserFormToUpdateDto(data);
  const statusMap = USER_STATUS_DOMAIN_TO_DTO;
  const originalStatusDto =
    statusMap[originalStatus as keyof typeof statusMap] ?? null;

  return {
    ...dto,
    isUpdatingStatus:
      originalStatusDto !== null && originalStatusDto !== dto.userStatus,
  };
}

/* DTO → Domain (Export) */
export function mapUserExportDtoToDomain(dto: UserExportDto): UserExportDomain {
  return {
    id: dto.id,
    name: dto.fullName,
    status: dto.userStatus,
    departmentName: dto.departmentName,
    roleName: dto.roleName,
  };
}

export function mapUserRowToBulkCreateDto(
  user: UserRow,
  createScopeOwnDepartmentOnly: boolean,
): UserBulkCreateDto | UserBulkCreateStaffDto {
  const primaryRole = user.departmentRoles[0];

  const base = {
    userName: user.userName,
    fullName: user.fullName,
    citizenId: user.citizenId,
    email: user.email,
    address: user.address,
    phoneNumber: user.phoneNumber,
    password: user.password,
    departmentCode: primaryRole.departmentId,
  };

  if (createScopeOwnDepartmentOnly) return base;
  return { ...base, roleCode: primaryRole.roleId };
}

export function mapUserImportFileRowToRow(row: UserImportFileRow): UserRow {
  return {
    userName: row.userName,
    fullName: row.fullName,
    citizenId: row.citizenId,
    email: row.email,
    address: row.address,
    phoneNumber: row.phoneNumber,
    password: "",
    confirmPassword: "",
    departmentRoles: [],
  };
}

/* FormData <-> SavedData */
export function mapUserFormToSavedData(form: UserFormData): UserFormSavedData {
  return {
    userName: form.userName,
    fullName: form.fullName,
    citizenId: form.citizenId,
    email: form.email,
    address: form.address,
    phone: form.phone,
    departmentRoles: form.departmentRoles,
  };
}

export function mapUserSavedFormToData(saved: UserFormSavedData): UserFormData {
  return { ...saved, userStatus: "" };
}

function mapUserDepartmentDtoToDomain(
  dto: UserDepartmentDto,
): UserDepartmentDomain {
  return {
    id: dto.departmentId,
    name: dto.departmentName,
    code: dto.departmentCode,
  };
}

export function mapUserCreateContextDtoToDomain(
  dto: UserCreateContextDtoResponse,
): UserCreateContextDomain {
  return {
    departments: dto.departmentList.map(mapUserDepartmentDtoToDomain),
    roles: dto.roleList.map(mapRoleDtoToDomain),
    createScopeOwnDepartmentOnly: dto.createScopeOwnDepartmentOnly,
  };
}

export function mapUserUpdateContextDtoToDomain(
  dto: UserUpdateContextDtoResponse,
): UserUpdateContextDomain {
  const user = mapUserDetailDtoToDomain(dto.user);
  user.departmentRoles = [
    {
      departmentId: dto.user.departmentCode,
      roleId: dto.user.roleCode,
      departmentName: dto.user.departmentName,
      roleName: dto.user.roleName,
    },
  ];

  return {
    ...user,
    departments: dto.departmentList.map(mapUserDepartmentDtoToDomain),
    roles: dto.roleList.map(mapRoleDtoToDomain),
    createScopeOwnDepartmentOnly: dto.createScopeOwnDepartmentOnly,
    canUpdateStatus: dto.canUpdateStatus,
    isOwnAccount: dto.isOwnAccount,
    isPermittedToUpdateStatus: dto.isPermittedToUpdateStatus,
  };
}
