import { type ApprovalDto } from "@/entities/approval";

export type ApplicationDtoType =
  | "PROPOSAL"
  | "RECORD"
  | "SOFT_GRN"
  | "QC"
  | "REPLACEMENT_ORDER"
  | "HARD_GRN"
  | "GIFTING"
  | "PAYMENT"
  | "REPORT"
  | "OUTBOUND_NOTE";

export type ApplicationDtoStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "SUBMITTED"
  | "APPROVED"
  | "REJECTED"
  | "CANCELLED"
  | "COMPLETED";

export type ApplicationCreatedByDto = {
  userID: string;
  fullName: string;
};

export type ApplicationDto = {
  id: string;
  title: string;
  createAt: string;
  applicationType: ApplicationDtoType;
  applicationStatus: ApplicationDtoStatus;
  canUserApprove: boolean;
  createBy: ApplicationCreatedByDto;
  approval: ApprovalDto[];
};

export type ApplicationPerms = {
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

export type ApplicationDtoResponse = {
  applicationList: ApplicationDto[];
  perms: ApplicationPerms;
};

export type ApplicationCreateDto = {
  title: string;
  createAt: string;
  applicationType: ApplicationDtoType;
  applicationStatus: ApplicationDtoStatus;
};

export type ApplicationBulkCreateDto = ApplicationCreateDto;

export type ApplicationExportDto = ApplicationDto;

export type ApproveApplicationDto = {
  comment: string;
};

export type RejectApplicationDto = {
  comment: string;
};
