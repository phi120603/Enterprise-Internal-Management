import { DRAFT_STATUS, type DraftStatus } from "./draft.model";
import { DRAFT_UI_STATUS, type DraftUiStatus } from "./draft.ui";
import { type DraftDtoStatus } from "./draft.dto";

/** DTO → Domain */
export const DRAFT_STATUS_DTO_TO_DOMAIN: Record<DraftDtoStatus, DraftStatus> = {
  EDITING: DRAFT_STATUS.editing,
  SUBMITTED: DRAFT_STATUS.submitted,
  REJECTED: DRAFT_STATUS.rejected,
  REJECTED_BY_HOD: DRAFT_STATUS.rejectedByHod,
  APPROVED: DRAFT_STATUS.approved,
};

/** Domain → DTO */
export const DRAFT_STATUS_DOMAIN_TO_DTO: Record<DraftStatus, DraftDtoStatus> = {
  [DRAFT_STATUS.editing]: "EDITING",
  [DRAFT_STATUS.submitted]: "SUBMITTED",
  [DRAFT_STATUS.rejected]: "REJECTED",
  [DRAFT_STATUS.rejectedByHod]: "REJECTED_BY_HOD",
  [DRAFT_STATUS.approved]: "APPROVED",
};

/** Domain → UI */
export const DRAFT_STATUS_DOMAIN_TO_UI: Record<DraftStatus, DraftUiStatus> = {
  [DRAFT_STATUS.editing]: DRAFT_UI_STATUS.editing,
  [DRAFT_STATUS.submitted]: DRAFT_UI_STATUS.submitted,
  [DRAFT_STATUS.rejected]: DRAFT_UI_STATUS.rejected,
  [DRAFT_STATUS.rejectedByHod]: DRAFT_UI_STATUS.rejectedByHod,
  [DRAFT_STATUS.approved]: DRAFT_UI_STATUS.approved,
};

/** UI → Domain */
export const DRAFT_STATUS_UI_TO_DOMAIN: Record<DraftUiStatus, DraftStatus> = {
  [DRAFT_UI_STATUS.editing]: DRAFT_STATUS.editing,
  [DRAFT_UI_STATUS.submitted]: DRAFT_STATUS.submitted,
  [DRAFT_UI_STATUS.rejected]: DRAFT_STATUS.rejected,
  [DRAFT_UI_STATUS.rejectedByHod]: DRAFT_STATUS.rejectedByHod,
  [DRAFT_UI_STATUS.approved]: DRAFT_STATUS.approved,
};
