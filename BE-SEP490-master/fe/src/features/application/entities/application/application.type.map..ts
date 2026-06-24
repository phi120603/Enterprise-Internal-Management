import { APPLICATION_TYPE, type ApplicationType } from "./application.model";
import { APPLICATION_UI_TYPE, type ApplicationUiType } from "./application.ui";
import { type ApplicationDtoType } from "./application.dto";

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
  REPORT: APPLICATION_TYPE.report,
  GIFTING: APPLICATION_TYPE.gifting,
  PAYMENT: APPLICATION_TYPE.payment,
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
