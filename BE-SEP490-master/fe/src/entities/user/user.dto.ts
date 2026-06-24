import { type RoleDto } from "../role";

export type UserStatusDto = "ACTIVE" | "DISABLED";

export type UserDepartmentDto = {
  departmentId: string;
  departmentName: string;
  departmentCode: string;
};

type UserBaseDto = {
  id: string;
  fullName: string;
  userStatus: UserStatusDto;

  departmentId: string;
  departmentName: string;
  departmentCode: string;
  roleId: string;
  roleName: string;
  roleCode: string;
};

export type UserTableDto = UserBaseDto;

export type UserDetailDto = UserBaseDto & {
  userName: string;
  citizenId: string;
  address: string;
  phoneNumber: string;
  email: string;
  imageUrl: string;
};

export type UserTablePerms = {
  canViewDetail: boolean;
  canCreate: boolean;
};

export type UserDetailPerms = {
  canUpdate: boolean;
};

export type UserTableDtoResponse = {
  userList: UserTableDto[];
  perms: UserTablePerms;
};

export type UserDetailDtoResponse = {
  user: UserDetailDto;
  perms: UserDetailPerms;
};

export type UserCreateContextDtoResponse = {
  departmentList: UserDepartmentDto[];
  roleList: RoleDto[];
  createScopeOwnDepartmentOnly: boolean;
};

export type UserUpdateContextDtoResponse = {
  user: UserDetailDto;
  departmentList: UserDepartmentDto[];
  roleList: RoleDto[];
  createScopeOwnDepartmentOnly: boolean;

  canUpdateStatus: boolean;
  isOwnAccount: boolean;
  isPermittedToUpdateStatus: boolean;
};

export type UserCreateDto = {
  userName: string;
  fullName: string;
  citizenId: string;
  address: string;
  phoneNumber: string;
  email: string;
  password: string;

  departmentCode: string;
  codeRole: string;
};

export type UserCreateStaffDto = {
  userName: string;
  fullName: string;
  citizenId: string;
  address: string;
  phoneNumber: string;
  email: string;
  password: string;

  departmentCode: string;
};

export type UserUpdateDto = {
  userName: string;
  fullName: string;
  citizenId: string;
  address: string;
  phoneNumber: string;
  email: string;

  departmentCode: string;
  roleCode: string;

  isUpdatingStatus: boolean;
  userStatus: UserStatusDto;
};

export type UpdateUserResponse = {
  id: string;

  statusUpdateApplied: boolean | null;
  statusWarningCode: string | null;
  statusWarningMessage: string | null;
};

export type UserUpdateProfileDto = {
  userName: string;
  fullName: string;
  citizenId: string;
  email: string;
  phoneNumber: string;
  address: string;
};

export type UserTransferDepartmentDto = {
  departmentCode: string;
  roleCode: string;
};

export type UserBulkCreateDto = {
  userName: string;
  fullName: string;
  citizenId: string;
  address: string;
  phoneNumber: string;
  email: string;
  password: string;

  departmentCode: string;
  roleCode: string;
};

export type UserBulkCreateStaffDto = {
  userName: string;
  fullName: string;
  citizenId: string;
  address: string;
  phoneNumber: string;
  email: string;
  password: string;

  departmentCode: string;
};

export type UserExportDto = {
  id: string;
  fullName: string;
  userStatus: UserStatusDto;
  departmentName: string;
  roleName: string;
};

export type ProfilePerms = {
  // Sidebar
  canViewApplicationGroupApplicationsSidebar: boolean;
  canViewApplicationGroupProposalsSidebar: boolean;
  canViewApplicationGroupRecordsSidebar: boolean;
  canViewApplicationGroupSoftGrnsSidebar: boolean;
  canViewApplicationGroupQcsSidebar: boolean;
  canViewApplicationGroupReplacementOrdersSidebar: boolean;
  canViewApplicationGroupHardGrnsSidebar: boolean;
  canViewApplicationGroupOutboundNotesSidebar: boolean;

  canViewPlanningSidebar: boolean;

  canViewSystemAccountsSidebar: boolean;
  canViewSystemDepartmentsSidebar: boolean;
  canViewSystemVendorsSidebar: boolean;
  canViewSystemPermissionsSidebar: boolean;

  canViewRdCollectionsSidebar: boolean;
  canViewRdDraftsSidebar: boolean;
  canViewRdSketchesSidebar: boolean;
  canViewRdFabricsSidebar: boolean;

  canViewInventoryWarehousesSidebar: boolean;
  canViewInventoryItemsSidebar: boolean;
  canViewInventoryFabricsSidebar: boolean;

  canViewDevSidebar: boolean;

  // Home page carousels
  canViewHomeDraftCarousel: boolean;
  canViewHomeSketchCarousel: boolean;
  canViewHomeItemCarousel: boolean;
  canViewHomePendingApplicationsCarousel: boolean;
  canViewHomeLatestApplicationsCarousel: boolean;
};

export type ProfileDtoResponse = {
  profile: UserDetailDto;
  perms: ProfilePerms;
};
