import { type Approval } from "@/entities/approval";

export const APPLICATION_TYPE = {
  proposal: "proposal",
  record: "record",
  softGrn: "softGrn",
  qc: "qc",
  replacementOrder: "replacementOrder",
  hardGrn: "hardGrn",
  gifting: "gifting",
  payment: "payment",
  report: "report",
  outboundNote: "outboundNote",
} as const;

export type ApplicationType =
  (typeof APPLICATION_TYPE)[keyof typeof APPLICATION_TYPE];

export const APPLICATION_STATUS = {
  approved: "approved",
  pending: "pending",
  inProgress: "inProgress",
  submitted: "submitted",
  rejected: "rejected",
  cancelled: "cancelled",
  completed: "completed",
} as const;

export type ApplicationStatus =
  (typeof APPLICATION_STATUS)[keyof typeof APPLICATION_STATUS];

export type ApplicationCreatedBy = {
  userId: string;
  fullName: string;
};

export type ApplicationDomain = {
  id: string; // STT
  title: string;
  createdBy: ApplicationCreatedBy; // Người tạo
  type: ApplicationType; // Loại đơn
  status: ApplicationStatus; // Trạng thái
  canUserApprove: boolean;
  createdAt: string; // Thời gian
  approvals: Approval[]; // Danh sách phê duyệt
};

export type ApplicationPermsDomain = {
  viewProposalDetail: boolean;
  viewRecordDetail: boolean;
  viewSoftGrnDetail: boolean;
  viewQcDetail: boolean;
  viewReplacementOrderDetail: boolean;
  viewHardGrnDetail: boolean;
  viewOutboundNoteDetail: boolean;
  enableCanUserApproveFilterAtStart: boolean;
  enableCreateByFilterAtStart: boolean;
};

export type ApplicationResponseDomain = {
  applicationList: ApplicationDomain[];
  perms: ApplicationPermsDomain;
};
