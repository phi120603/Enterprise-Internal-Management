export type PermItemDto = {
  id: string;
  departmentId: string;
  departmentName: string;
  roleId: string;
  roleName: string;
  permit: boolean;
};

export type PermItemUpdateDto = {
  id: string;
  permit: boolean;
};
