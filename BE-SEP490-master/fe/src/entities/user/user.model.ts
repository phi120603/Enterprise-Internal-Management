export const USER_STATUS = {
  active: "active",
  disabled: "disabled",
} as const;

export type UserStatus = (typeof USER_STATUS)[keyof typeof USER_STATUS];

export type DepartmentRole = {
  departmentId: string;
  roleId: string;
  departmentName: string;
  roleName: string;
};

type UserBase = {
  id: string;
  userName: string;
  name: string;
  status: UserStatus;

  departmentRoles: DepartmentRole[];
};

export type UserTableDomain = UserBase;

export type UserDetailDomain = UserBase & {
  fullName: string;
  email: string;
  address: string;
  phone: string;
  citizenId: string;
  imageUrl: string;
  departmentId: string;
};

export type UserDepartmentDomain = {
  id: string;
  name: string;
  code: string;
};

export type UserCreateContextDomain = {
  departments: UserDepartmentDomain[];
  roles: import("../role").RoleDomain[];
  createScopeOwnDepartmentOnly: boolean;
};

export type UserUpdateContextDomain = UserDetailDomain & {
  departments: UserDepartmentDomain[];
  roles: import("../role").RoleDomain[];
  createScopeOwnDepartmentOnly: boolean;
  canUpdateStatus: boolean;
  isOwnAccount: boolean;
  isPermittedToUpdateStatus: boolean;
};

export type UserDetailPermsDomain = {
  canUpdate: boolean;
};

export type UserDetailResponseDomain = {
  user: UserDetailDomain;
  perms: UserDetailPermsDomain;
};
