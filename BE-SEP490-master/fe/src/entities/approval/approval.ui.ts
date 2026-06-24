export const APPROVAL_UI_STATUS = {
  pending: "Chờ duyệt",
  inProgress: "Đang xử lý",
  approved: "Đã duyệt",
  rejected: "Từ chối",
  skipped: "Bỏ qua",
} as const;

export type ApprovalUiStatus =
  (typeof APPROVAL_UI_STATUS)[keyof typeof APPROVAL_UI_STATUS];

export type ApprovalUi = {
  stepNo: number;
  comment?: string;
  approvedAt?: string;
  approvalStatus: ApprovalUiStatus;
  approvedBy?: {
    userId: string;
    fullName: string;
  };
};
