import { type ApprovalUi } from "@/entities/approval";
import { type ApplicationType } from "./application.model";

export const APPLICATION_UI_TYPE = {
  proposal: "Đơn đề xuất",
  record: "Biên bản",
  softGrn: "Đơn nhập kho mềm",
  qc: "Đơn kiểm tra chất lượng",
  replacementOrder: "Đơn sản xuất bù",
  hardGrn: "Đơn nhập kho cứng",
  gifting: "Đơn tặng quà",
  payment: "Đơn thanh toán",
  report: "Báo cáo",
  outboundNote: "Đơn xuất kho",
} as const;

export type ApplicationUiType =
  (typeof APPLICATION_UI_TYPE)[keyof typeof APPLICATION_UI_TYPE];

export const APPLICATION_UI_STATUS = {
  approved: "Đã duyệt",
  pending: "Chưa duyệt",
  inProgress: "Đang xử lý",
  submitted: "Đã nộp",
  rejected: "Từ chối",
  cancelled: "Đã hủy",
  completed: "Hoàn thành",
} as const;

export type ApplicationUiStatus =
  (typeof APPLICATION_UI_STATUS)[keyof typeof APPLICATION_UI_STATUS];

export type ApplicationUi = {
  id: string;
  title: string;
  createdAt: string;
  type: ApplicationUiType;
  typeKey: ApplicationType;
  status: ApplicationUiStatus;
  canUserApprove: boolean;
  createdBy: {
    userId: string;
    fullName: string;
  };
  approvals: ApprovalUi[];
  approvalStep?: number;
};
