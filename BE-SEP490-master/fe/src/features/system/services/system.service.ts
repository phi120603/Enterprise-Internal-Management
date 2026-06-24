import { apiClient } from "@/lib/apiClient";
import { API_ROUTES } from "@/data/config/routing/api-routes";
import {
  type UserBulkCreateDto,
  type UserDetailResponseDomain,
  type UserDetailDtoResponse,
  type UserExportDomain,
  type UserFilters,
  type UserFormData,
  type UserTableDomain,
  type UserTableDtoResponse,
  mapUserDetailResponseDtoToDomain,
  mapUserExportDtoToDomain,
  mapUserFormToCreateDto,
  mapUserFormToUpdateDtoWithOriginalStatus,
  mapUserTableDtoToDomain,
  type UserCreateContextDtoResponse,
  type UserUpdateContextDtoResponse,
  type UserCreateContextDomain,
  type UserUpdateContextDomain,
  mapUserCreateContextDtoToDomain,
  mapUserUpdateContextDtoToDomain,
  type UpdateUserResponse,
} from "@/entities/user";
import {
  type DepartmentDetailResponseDomain,
  type DepartmentDetailDtoResponse,
  type DepartmentExportDomain,
  type DepartmentExportDto,
  type DepartmentFilters,
  type DepartmentFormData,
  type DepartmentTableResponseDomain,
  type DepartmentTableDtoResponse,
  mapDepartmentDetailResponseDtoToDomain,
  mapDepartmentExportDtoToDomain,
  mapDepartmentFormToCreateDto,
  mapDepartmentFormToUpdateDtoWithOriginalStatus,
  mapDepartmentTableResponseDtoToDomain,
  type DepartmentCreateContextDtoResponse,
  type DepartmentUpdateContextDtoResponse,
  type DepartmentCreateContextDomain,
  type DepartmentUpdateContextDomain,
  type UpdateDepartmentResponse,
  mapDepartmentCreateContextDtoToDomain,
  mapDepartmentUpdateContextDtoToDomain,
} from "@/entities/department";
import {
  type PermTableDtoResponse,
  type PermDetailDtoResponse,
  type PermUpdateDto,
  type PermTableResponseDomain,
  type PermDetailResponseDomain,
  mapPermTableResponseDtoToDomain,
  mapPermDetailResponseDtoToDomain,
} from "@/features/system/entities/perm";
import {
  type RoleDto,
  type RoleDomain,
  mapRoleDtoToDomain,
} from "@/entities/role";

import { buildUserQuery, buildDepartmentQuery } from "./query";
import { type TableQuery } from "@/hooks/query/useTableQuery";

export const systemService = {
  async getAllUsers(
    params?: TableQuery<UserFilters>,
  ): Promise<UserTableDomain[]> {
    const res = await apiClient.get<UserTableDtoResponse>(
      API_ROUTES.system.employees,
      { params: buildUserQuery(params ?? {}) },
    );
    return (res.data.userList ?? []).map(mapUserTableDtoToDomain);
  },

  async getAllUsersExport(
    params?: TableQuery<UserFilters>,
  ): Promise<UserExportDomain[]> {
    const res = await apiClient.get<UserTableDtoResponse>(
      API_ROUTES.system.employees,
      { params: buildUserQuery(params ?? {}) },
    );
    return (res.data.userList ?? []).map(mapUserExportDtoToDomain);
  },

  async getUserById(id: string): Promise<UserDetailResponseDomain> {
    const res = await apiClient.get<UserDetailDtoResponse>(
      API_ROUTES.system.employeeDetail(id),
    );
    return mapUserDetailResponseDtoToDomain(res.data, id);
  },

  async getUserCreateContext(): Promise<UserCreateContextDomain> {
    const res = await apiClient.get<UserCreateContextDtoResponse>(
      API_ROUTES.system.createManager,
    );
    return mapUserCreateContextDtoToDomain(res.data);
  },

  async getUserUpdateContext(id: string): Promise<UserUpdateContextDomain> {
    const res = await apiClient.get<UserUpdateContextDtoResponse>(
      API_ROUTES.system.updateEmployee(id),
    );
    return mapUserUpdateContextDtoToDomain(res.data);
  },

  async createUser(
    data: UserFormData,
    password: string,
    createScopeOwnDepartmentOnly: boolean,
    file?: Blob | null,
  ): Promise<{ id: string }> {
    const dto = mapUserFormToCreateDto(
      data,
      password,
      createScopeOwnDepartmentOnly,
    );
    const url = createScopeOwnDepartmentOnly
      ? API_ROUTES.system.createStaff
      : API_ROUTES.system.createManager;

    const formData = new FormData();
    formData.append(
      "data",
      new Blob([JSON.stringify(dto)], { type: "application/json" }),
    );
    if (file) {
      formData.append(
        "file",
        file instanceof File
          ? file
          : new File([file], "photo.jpg", { type: "image/jpeg" }),
      );
    }

    const res = await apiClient.post<{ id: string }>(url, formData, {
      headers: { "Content-Type": null },
    });

    return { id: res.data.id };
  },

  async bulkCreateUser(data: UserBulkCreateDto): Promise<{ id: string }> {
    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.system.createManager,
      data,
    );

    return { id: res.data.id };
  },

  async updateUser(
    id: string,
    data: UserFormData,
    originalStatus: UserFormData["userStatus"],
    file?: Blob | null,
  ): Promise<UpdateUserResponse> {
    const dto = mapUserFormToUpdateDtoWithOriginalStatus(data, originalStatus);

    const formData = new FormData();
    formData.append(
      "data",
      new Blob([JSON.stringify(dto)], { type: "application/json" }),
    );

    if (file) {
      formData.append(
        "file",
        file instanceof File
          ? file
          : new File([file], "photo.jpg", { type: "image/jpeg" }),
      );
    }

    const res = await apiClient.put<UpdateUserResponse>(
      API_ROUTES.system.updateEmployee(id),
      formData,
      {
        headers: { "Content-Type": null },
      },
    );

    return res.data;
  },

  async getDepartments(
    params?: TableQuery<DepartmentFilters>,
  ): Promise<DepartmentTableResponseDomain> {
    const res = await apiClient.get<DepartmentTableDtoResponse>(
      API_ROUTES.system.departments,
      {
        params: buildDepartmentQuery(params ?? {}),
      },
    );

    return mapDepartmentTableResponseDtoToDomain(res.data);
  },

  async getDepartmentsExport(
    params?: TableQuery<DepartmentFilters>,
  ): Promise<DepartmentExportDomain[]> {
    const res = await apiClient.get<DepartmentExportDto[]>(
      API_ROUTES.system.departments,
      {
        params: buildDepartmentQuery(params ?? {}),
      },
    );

    return res.data.map(mapDepartmentExportDtoToDomain);
  },

  async getDepartmentById(id: string): Promise<DepartmentDetailResponseDomain> {
    const res = await apiClient.get<DepartmentDetailDtoResponse>(
      API_ROUTES.system.departmentDetail(id),
    );

    return mapDepartmentDetailResponseDtoToDomain(res.data);
  },

  async getDepartmentCreateContext(): Promise<DepartmentCreateContextDomain> {
    const res = await apiClient.get<DepartmentCreateContextDtoResponse>(
      API_ROUTES.system.createDepartment,
    );

    return mapDepartmentCreateContextDtoToDomain(res.data);
  },

  async getDepartmentUpdateContext(
    id: string,
  ): Promise<DepartmentUpdateContextDomain> {
    const res = await apiClient.get<DepartmentUpdateContextDtoResponse>(
      API_ROUTES.system.updateDepartment(id),
    );

    return mapDepartmentUpdateContextDtoToDomain(res.data);
  },

  async updateDepartment(
    id: string,
    data: DepartmentFormData,
    originalStatus: DepartmentFormData["status"],
  ): Promise<UpdateDepartmentResponse> {
    const dto = mapDepartmentFormToUpdateDtoWithOriginalStatus(
      data,
      originalStatus,
    );

    const res = await apiClient.put<UpdateDepartmentResponse>(
      API_ROUTES.system.updateDepartment(id),
      dto,
    );

    return res.data;
  },

  async createDepartment(data: DepartmentFormData): Promise<{ id: string }> {
    const dto = mapDepartmentFormToCreateDto(data);

    const res = await apiClient.post<{ id: string }>(
      API_ROUTES.system.createDepartment,
      dto,
    );

    return { id: res.data.id };
  },

  async getPermissions(): Promise<PermTableResponseDomain> {
    const res = await apiClient.get<PermTableDtoResponse>(
      API_ROUTES.system.permissions,
    );
    return mapPermTableResponseDtoToDomain(res.data);
  },

  async getPermissionById(id: string): Promise<PermDetailResponseDomain> {
    const res = await apiClient.get<PermDetailDtoResponse>(
      API_ROUTES.system.permissionDetail(id),
    );
    return mapPermDetailResponseDtoToDomain(res.data);
  },

  async updatePermission(id: string, dto: PermUpdateDto): Promise<void> {
    await apiClient.put(API_ROUTES.system.updatePermission(id), dto);
  },

  async getRoles(): Promise<RoleDomain[]> {
    const res = await apiClient.get<RoleDto[]>(API_ROUTES.system.roles);
    return res.data.map(mapRoleDtoToDomain);
  },
};
