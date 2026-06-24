import { APPROVAL_STATUS, type ApprovalStatus } from "./approval.model";
import { APPROVAL_UI_STATUS, type ApprovalUiStatus } from "./approval.ui";
import { type ApprovalDtoStatus } from "./approval.dto";

export const APPROVAL_STATUS_DTO_TO_DOMAIN: Record<
  ApprovalDtoStatus,
  ApprovalStatus
> = {
  PENDING: APPROVAL_STATUS.pending,
  IN_PROGRESS: APPROVAL_STATUS.inProgress,
  APPROVED: APPROVAL_STATUS.approved,
  REJECTED: APPROVAL_STATUS.rejected,
  SKIPPED: APPROVAL_STATUS.skipped,
};

export const APPROVAL_STATUS_DOMAIN_TO_DTO: Record<
  ApprovalStatus,
  ApprovalDtoStatus
> = {
  [APPROVAL_STATUS.pending]: "PENDING",
  [APPROVAL_STATUS.inProgress]: "IN_PROGRESS",
  [APPROVAL_STATUS.approved]: "APPROVED",
  [APPROVAL_STATUS.rejected]: "REJECTED",
  [APPROVAL_STATUS.skipped]: "SKIPPED",
};

export const APPROVAL_STATUS_DOMAIN_TO_UI: Record<
  ApprovalStatus,
  ApprovalUiStatus
> = {
  [APPROVAL_STATUS.pending]: APPROVAL_UI_STATUS.pending,
  [APPROVAL_STATUS.inProgress]: APPROVAL_UI_STATUS.inProgress,
  [APPROVAL_STATUS.approved]: APPROVAL_UI_STATUS.approved,
  [APPROVAL_STATUS.rejected]: APPROVAL_UI_STATUS.rejected,
  [APPROVAL_STATUS.skipped]: APPROVAL_UI_STATUS.skipped,
};

export const APPROVAL_STATUS_UI_TO_DOMAIN: Record<
  ApprovalUiStatus,
  ApprovalStatus
> = {
  [APPROVAL_UI_STATUS.pending]: APPROVAL_STATUS.pending,
  [APPROVAL_UI_STATUS.inProgress]: APPROVAL_STATUS.inProgress,
  [APPROVAL_UI_STATUS.approved]: APPROVAL_STATUS.approved,
  [APPROVAL_UI_STATUS.rejected]: APPROVAL_STATUS.rejected,
  [APPROVAL_UI_STATUS.skipped]: APPROVAL_STATUS.skipped,
};
