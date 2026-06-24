import { type PlanDtoStatus } from "./plan.dto";
import { PLAN_STATUS, type PlanStatus } from "./plan.model";
import { PLAN_UI_STATUS, type PlanUiStatus } from "./plan.ui";

export const PLAN_STATUS_DTO_TO_DOMAIN: Record<PlanDtoStatus, PlanStatus> = {
  NOT_STARTED: PLAN_STATUS.notStarted,
  IN_PROGRESS: PLAN_STATUS.inProgress,
  DONE: PLAN_STATUS.done,
};

export const PLAN_STATUS_DOMAIN_TO_DTO: Record<PlanStatus, PlanDtoStatus> = {
  [PLAN_STATUS.notStarted]: "NOT_STARTED",
  [PLAN_STATUS.inProgress]: "IN_PROGRESS",
  [PLAN_STATUS.done]: "DONE",
};

export const PLAN_STATUS_DOMAIN_TO_UI: Record<PlanStatus, PlanUiStatus> = {
  [PLAN_STATUS.notStarted]: PLAN_UI_STATUS.notStarted,
  [PLAN_STATUS.inProgress]: PLAN_UI_STATUS.inProgress,
  [PLAN_STATUS.done]: PLAN_UI_STATUS.done,
};

export const PLAN_STATUS_UI_TO_DOMAIN: Record<PlanUiStatus, PlanStatus> = {
  [PLAN_UI_STATUS.notStarted]: PLAN_STATUS.notStarted,
  [PLAN_UI_STATUS.inProgress]: PLAN_STATUS.inProgress,
  [PLAN_UI_STATUS.done]: PLAN_STATUS.done,
};
