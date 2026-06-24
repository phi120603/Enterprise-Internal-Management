import { type PermItemUi } from "../perm-item";
import { type PermTablePermsDomain } from "./perm.model";

export const PERM_TYPE_UI = {
  home: "Trang chủ",
  admin: "Quản trị",
  planning: "Kế hoạch",
  project: "Dự án",
  plan: "Kế hoạch",
  collection: "Bộ sưu tập",
  draft: "Bản thô",
  sketch: "Bản kỹ thuật",
  fabric: "Vải",
  warehouse: "Kho",
  item: "Mặt hàng",
  softGrn: "Đơn nhập kho mềm",
  qc: "Đơn kiểm tra chất lượng",
  hardGrn: "Đơn nhập kho cứng",
  replacementOrder: "Đơn sản xuất bù",
  outboundNote: "Đơn xuất kho",
  proposal: "Đơn đề xuất",
  application: "Đơn duyệt",
  record: "Biên bản",
  user: "Người dùng",
  department: "Phòng ban",
  vendor: "Nhà cung cấp",
  permission: "Quyền",
} as const;

export type PermTypeUi = (typeof PERM_TYPE_UI)[keyof typeof PERM_TYPE_UI];

export type PermTableUi = {
  id: string;
  name: string;
  description: string;
  adminPermission: boolean;
  permissionType: PermTypeUi;
};

export type PermDetailUi = {
  id: string;
  permItems: PermItemUi[];
};

export type PermTableResponseUi = {
  permList: PermTableUi[];
  perms: PermTablePermsDomain;
};

export type PermDetailResponseUi = PermDetailUi;
