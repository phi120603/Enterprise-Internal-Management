import { type PermItemDto, type PermItemUpdateDto } from "../perm-item";

export type PermissionDtoType =
  | "HOME"
  | "ADMIN"
  | "PLANNING"
  | "PROJECT"
  | "PLAN"
  | "COLLECTION"
  | "DRAFT"
  | "SKETCH"
  | "FABRIC"
  | "WAREHOUSE"
  | "ITEM"
  | "SOFT_GRN"
  | "QC"
  | "HARD_GRN"
  | "REPLACEMENT_ORDER"
  | "OUTBOUND_NOTE"
  | "PROPOSAL"
  | "APPLICATION"
  | "RECORD"
  | "USER"
  | "DEPARTMENT"
  | "VENDOR"
  | "PERMISSION";

export type PermBaseDto = {
  id: string;
};

export type PermTableDto = PermBaseDto & {
  name: string;
  description: string;
  adminPermission: boolean;
  permissionType: PermissionDtoType;
};

export type PermDetailDto = PermBaseDto & {
  permList: PermItemDto[];
};

export type PermTablePerms = {
  canViewPermission: boolean;
  canUpdatePermission: boolean;
  canViewAdminPermission: boolean;
  canUpdateAdminPermission: boolean;
};

export type PermTableDtoResponse = {
  permList: PermTableDto[];
  perms: PermTablePerms;
};

export type PermDetailDtoResponse = PermDetailDto;

export type PermUpdateDto = {
  description: string;
  permList: PermItemUpdateDto[];
};
