import {
  APPLICATION_STATUS,
  APPLICATION_TYPE,
  type ApplicationStatus,
  type ApplicationType,
} from "./application.model";
import {
  APPLICATION_UI_STATUS,
  APPLICATION_UI_TYPE,
  type ApplicationUiStatus,
  type ApplicationUiType,
} from "./application.ui";
import {
  type ApplicationDtoStatus,
  type ApplicationDtoType,
} from "./application.dto";

export const APPLICATION_TYPE_DTO_TO_DOMAIN: Record<
  ApplicationDtoType,
  ApplicationType
> = {
  PROPOSAL: APPLICATION_TYPE.proposal,
  RECORD: APPLICATION_TYPE.record,
  SOFT_GRN: APPLICATION_TYPE.softGrn,
  QC: APPLICATION_TYPE.qc,
  REPLACEMENT_ORDER: APPLICATION_TYPE.replacementOrder,
  HARD_GRN: APPLICATION_TYPE.hardGrn,
  GIFTING: APPLICATION_TYPE.gifting,
  PAYMENT: APPLICATION_TYPE.payment,
  REPORT: APPLICATION_TYPE.report,
  OUTBOUND_NOTE: APPLICATION_TYPE.outboundNote,
};

export const APPLICATION_TYPE_DOMAIN_TO_DTO: Record<
  ApplicationType,
  ApplicationDtoType
> = {
  [APPLICATION_TYPE.proposal]: "PROPOSAL",
  [APPLICATION_TYPE.record]: "RECORD",
  [APPLICATION_TYPE.softGrn]: "SOFT_GRN",
  [APPLICATION_TYPE.qc]: "QC",
  [APPLICATION_TYPE.replacementOrder]: "REPLACEMENT_ORDER",
  [APPLICATION_TYPE.hardGrn]: "HARD_GRN",
  [APPLICATION_TYPE.gifting]: "GIFTING",
  [APPLICATION_TYPE.payment]: "PAYMENT",
  [APPLICATION_TYPE.report]: "REPORT",
  [APPLICATION_TYPE.outboundNote]: "OUTBOUND_NOTE",
};

export const APPLICATION_TYPE_DOMAIN_TO_UI: Record<
  ApplicationType,
  ApplicationUiType
> = {
  [APPLICATION_TYPE.proposal]: APPLICATION_UI_TYPE.proposal,
  [APPLICATION_TYPE.record]: APPLICATION_UI_TYPE.record,
  [APPLICATION_TYPE.softGrn]: APPLICATION_UI_TYPE.softGrn,
  [APPLICATION_TYPE.qc]: APPLICATION_UI_TYPE.qc,
  [APPLICATION_TYPE.replacementOrder]: APPLICATION_UI_TYPE.replacementOrder,
  [APPLICATION_TYPE.hardGrn]: APPLICATION_UI_TYPE.hardGrn,
  [APPLICATION_TYPE.gifting]: APPLICATION_UI_TYPE.gifting,
  [APPLICATION_TYPE.payment]: APPLICATION_UI_TYPE.payment,
  [APPLICATION_TYPE.report]: APPLICATION_UI_TYPE.report,
  [APPLICATION_TYPE.outboundNote]: APPLICATION_UI_TYPE.outboundNote,
};

export const APPLICATION_TYPE_UI_TO_DOMAIN: Record<
  ApplicationUiType,
  ApplicationType
> = {
  [APPLICATION_UI_TYPE.proposal]: APPLICATION_TYPE.proposal,
  [APPLICATION_UI_TYPE.record]: APPLICATION_TYPE.record,
  [APPLICATION_UI_TYPE.softGrn]: APPLICATION_TYPE.softGrn,
  [APPLICATION_UI_TYPE.qc]: APPLICATION_TYPE.qc,
  [APPLICATION_UI_TYPE.replacementOrder]: APPLICATION_TYPE.replacementOrder,
  [APPLICATION_UI_TYPE.hardGrn]: APPLICATION_TYPE.hardGrn,
  [APPLICATION_UI_TYPE.gifting]: APPLICATION_TYPE.gifting,
  [APPLICATION_UI_TYPE.payment]: APPLICATION_TYPE.payment,
  [APPLICATION_UI_TYPE.report]: APPLICATION_TYPE.report,
  [APPLICATION_UI_TYPE.outboundNote]: APPLICATION_TYPE.outboundNote,
};

export const APPLICATION_STATUS_DTO_TO_DOMAIN: Record<
  ApplicationDtoStatus,
  ApplicationStatus
> = {
  APPROVED: APPLICATION_STATUS.approved,
  PENDING: APPLICATION_STATUS.pending,
  IN_PROGRESS: APPLICATION_STATUS.inProgress,
  SUBMITTED: APPLICATION_STATUS.submitted,
  REJECTED: APPLICATION_STATUS.rejected,
  CANCELLED: APPLICATION_STATUS.cancelled,
  COMPLETED: APPLICATION_STATUS.completed,
};

export const APPLICATION_STATUS_DOMAIN_TO_DTO: Record<
  ApplicationStatus,
  ApplicationDtoStatus
> = {
  [APPLICATION_STATUS.approved]: "APPROVED",
  [APPLICATION_STATUS.pending]: "PENDING",
  [APPLICATION_STATUS.inProgress]: "IN_PROGRESS",
  [APPLICATION_STATUS.submitted]: "SUBMITTED",
  [APPLICATION_STATUS.rejected]: "REJECTED",
  [APPLICATION_STATUS.cancelled]: "CANCELLED",
  [APPLICATION_STATUS.completed]: "COMPLETED",
};

export const APPLICATION_STATUS_DOMAIN_TO_UI: Record<
  ApplicationStatus,
  ApplicationUiStatus
> = {
  [APPLICATION_STATUS.approved]: APPLICATION_UI_STATUS.approved,
  [APPLICATION_STATUS.pending]: APPLICATION_UI_STATUS.pending,
  [APPLICATION_STATUS.inProgress]: APPLICATION_UI_STATUS.inProgress,
  [APPLICATION_STATUS.submitted]: APPLICATION_UI_STATUS.submitted,
  [APPLICATION_STATUS.rejected]: APPLICATION_UI_STATUS.rejected,
  [APPLICATION_STATUS.cancelled]: APPLICATION_UI_STATUS.cancelled,
  [APPLICATION_STATUS.completed]: APPLICATION_UI_STATUS.completed,
};

export const APPLICATION_STATUS_UI_TO_DOMAIN: Record<
  ApplicationUiStatus,
  ApplicationStatus
> = {
  [APPLICATION_UI_STATUS.approved]: APPLICATION_STATUS.approved,
  [APPLICATION_UI_STATUS.pending]: APPLICATION_STATUS.pending,
  [APPLICATION_UI_STATUS.inProgress]: APPLICATION_STATUS.inProgress,
  [APPLICATION_UI_STATUS.submitted]: APPLICATION_STATUS.submitted,
  [APPLICATION_UI_STATUS.rejected]: APPLICATION_STATUS.rejected,
  [APPLICATION_UI_STATUS.cancelled]: APPLICATION_STATUS.cancelled,
  [APPLICATION_UI_STATUS.completed]: APPLICATION_STATUS.completed,
};
