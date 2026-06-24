export const USER_UI_STATUS = {
  active: "Kích hoạt",
  disabled: "Vô hiệu hóa",
} as const;

export type UserUiStatus = (typeof USER_UI_STATUS)[keyof typeof USER_UI_STATUS];

export type DepartmentUIRole = {
  departmentId: string;
  departmentName: string;
  roleId: string;
  roleName: string;
};

type UserBaseUi = {
  id: string;
  name: string;
  status: UserUiStatus;
  /** Primary department display name (for sort/display convenience) */
  department: string;
  /** Primary role display name (for sort/display convenience) */
  role: string;

  departmentRoles: DepartmentUIRole[];
};

export type UserTableUi = UserBaseUi;

export type UserDetailUi = UserBaseUi & {
  fullName: string;
  email: string;
  address: string;
  phone: string;
  citizenId: string;
  imageUrl: string;
};
