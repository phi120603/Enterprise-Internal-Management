import { type PhaseDtoStatus } from "./phase.dto";
import { PHASE_STATUS, type PhaseStatus } from "./phase.model";
import { PHASE_UI_STATUS, type PhaseUiStatus } from "./phase.ui";

export const PHASE_STATUS_DTO_TO_DOMAIN: Record<PhaseDtoStatus, PhaseStatus> = {
  NOT_STARTED: PHASE_STATUS.notStarted,
  IN_PROGRESS: PHASE_STATUS.inProgress,
  DONE: PHASE_STATUS.done,
};

export const PHASE_STATUS_DOMAIN_TO_DTO: Record<PhaseStatus, PhaseDtoStatus> = {
  [PHASE_STATUS.notStarted]: "NOT_STARTED",
  [PHASE_STATUS.inProgress]: "IN_PROGRESS",
  [PHASE_STATUS.done]: "DONE",
};

export const PHASE_STATUS_DOMAIN_TO_UI: Record<PhaseStatus, PhaseUiStatus> = {
  [PHASE_STATUS.notStarted]: PHASE_UI_STATUS.notStarted,
  [PHASE_STATUS.inProgress]: PHASE_UI_STATUS.inProgress,
  [PHASE_STATUS.done]: PHASE_UI_STATUS.done,
};

export const PHASE_STATUS_UI_TO_DOMAIN: Record<PhaseUiStatus, PhaseStatus> = {
  [PHASE_UI_STATUS.notStarted]: PHASE_STATUS.notStarted,
  [PHASE_UI_STATUS.inProgress]: PHASE_STATUS.inProgress,
  [PHASE_UI_STATUS.done]: PHASE_STATUS.done,
};
