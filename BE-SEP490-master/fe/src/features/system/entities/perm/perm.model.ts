import { type PermItemDomain } from "../perm-item";

export const PERM_TYPE = {
  home: "home",
  admin: "admin",
  planning: "planning",
  project: "project",
  plan: "plan",
  collection: "collection",
  draft: "draft",
  sketch: "sketch",
  fabric: "fabric",
  warehouse: "warehouse",
  item: "item",
  softGrn: "softGrn",
  qc: "qc",
  hardGrn: "hardGrn",
  replacementOrder: "replacementOrder",
  outboundNote: "outboundNote",
  proposal: "proposal",
  application: "application",
  record: "record",
  user: "user",
  department: "department",
  vendor: "vendor",
  permission: "permission",
} as const;

export type PermType = (typeof PERM_TYPE)[keyof typeof PERM_TYPE];

export type PermTableDomain = {
  id: string;
  name: string;
  description: string;
  adminPermission: boolean;
  permissionType: PermType;
};

export type PermDetailDomain = {
  id: string;
  permItems: PermItemDomain[];
};

export type PermTablePermsDomain = {
  canViewPermission: boolean;
  canUpdatePermission: boolean;
  canViewAdminPermission: boolean;
  canUpdateAdminPermission: boolean;
};

export type PermTableResponseDomain = {
  permList: PermTableDomain[];
  perms: PermTablePermsDomain;
};

export type PermDetailResponseDomain = PermDetailDomain;
