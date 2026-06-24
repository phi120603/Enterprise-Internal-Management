import { type UserDetailDomain, type UserTableDomain } from "./user.model";
import { type UserExportDomain } from "./user.export";
import { USER_STATUS } from "./user.model";

export const mockUserTable: UserTableDomain[] = [
  {
    id: "1",
    userName: "phungminha",
    name: "Phùng Minh A",
    status: USER_STATUS.active,
    departmentRoles: [
      {
        departmentId: "dept-bod-id",
        roleId: "role-manager-id",
        departmentName: "Ban giám đốc",
        roleName: "Quản lý",
      },
      {
        departmentId: "dept-sale-id",
        roleId: "role-manager-id",
        departmentName: "Kinh doanh",
        roleName: "Quản lý",
      },
    ],
  },
  {
    id: "2",
    userName: "phamgiab",
    name: "Phạm Gia B",
    status: USER_STATUS.disabled,
    departmentRoles: [
      {
        departmentId: "dept-rd-id",
        roleId: "role-staff-id",
        departmentName: "Nghiên cứu & Phát triển",
        roleName: "Nhân viên",
      },
    ],
  },
  {
    id: "3",
    userName: "nguyenminhc",
    name: "Nguyễn Minh C",
    status: USER_STATUS.disabled,
    departmentRoles: [
      {
        departmentId: "INV",
        roleId: "ROLE_STAFF",
        departmentName: "Kho",
        roleName: "Nhân viên",
      },
      {
        departmentId: "ACC",
        roleId: "ROLE_STAFF",
        departmentName: "Kế toán",
        roleName: "Nhân viên",
      },
    ],
  },
];

export const mockUserDetail: UserDetailDomain = {
  id: "1",
  userName: "phungminha",
  fullName: "Phùng Minh A",
  email: "hod1@cym.com",
  name: "Phùng Minh A",
  address: "Hà Nội",
  phone: "0123456789",
  citizenId: "001234567890",
  imageUrl: "",
  status: USER_STATUS.active,
  departmentRoles: [
    {
      departmentId: "BOD",
      roleId: "ROLE_MANAGER",
      departmentName: "Ban giám đốc",
      roleName: "Quản lý",
    },
    {
      departmentId: "SALE",
      roleId: "ROLE_MANAGER",
      departmentName: "Kinh doanh",
      roleName: "Quản lý",
    },
  ],
  departmentId: "BOD",
};

export const mockUserExport: UserExportDomain[] = [
  {
    id: "1",
    name: "Phùng Minh A",
    status: "ACTIVE",
    departmentName: "Ban giám đốc",
    roleName: "Quản lý",
  },
  {
    id: "2",
    name: "Phạm Gia B",
    status: "ACTIVE",
    departmentName: "Nghiên cứu và phát triển",
    roleName: "Nhân viên",
  },
  {
    id: "3",
    name: "Nguyễn Minh C",
    status: "ACTIVE",
    departmentName: "Kho",
    roleName: "Nhân viên",
  },
];
