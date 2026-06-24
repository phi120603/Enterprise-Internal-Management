export const APPROVAL_STATUS = {
  pending: "pending",
  inProgress: "inProgress",
  approved: "approved",
  rejected: "rejected",
  skipped: "skipped",
} as const;

export type ApprovalStatus =
  (typeof APPROVAL_STATUS)[keyof typeof APPROVAL_STATUS];

export type ApprovalApprovedBy = {
  userId: string;
  fullName: string;
};

export type Approval = {
  stepNo: number;
  comment?: string;
  approvedAt?: string;
  approvalStatus: ApprovalStatus;
  approvedBy?: ApprovalApprovedBy;
};
