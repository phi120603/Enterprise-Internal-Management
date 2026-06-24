import { type RoleDomain } from "./role.model";

export const mockRoleTable: RoleDomain[] = [
  {
    id: "1",
    name: "Admin",
    code: "ROLE_ADMIN",
  },
  {
    id: "2",
    name: "Quản lý",
    code: "ROLE_MANAGER",
  },
  {
    id: "3",
    name: "Nhân viên",
    code: "ROLE_STAFF",
  },
];
