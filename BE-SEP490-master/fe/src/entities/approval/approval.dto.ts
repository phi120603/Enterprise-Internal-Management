export type ApprovalDtoStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "APPROVED"
  | "REJECTED"
  | "SKIPPED";

export type ApprovalApprovedByDto = {
  userID: string;
  fullName: string;
};

export type ApprovalDto = {
  stepNo: number;
  comment?: string;
  approvedAt?: string;
  approvalStatus: ApprovalDtoStatus;
  approvedBy?: ApprovalApprovedByDto;
};
