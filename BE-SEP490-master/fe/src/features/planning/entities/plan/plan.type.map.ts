import { type PlanDtoType } from "./plan.dto";
import { PLAN_TYPE, type PlanType } from "./plan.model";
import { PLAN_UI_TYPE, type PlanUiType } from "./plan.ui";

export const PLAN_TYPE_DTO_TO_DOMAIN: Record<PlanDtoType, PlanType> = {
  DESIGN: PLAN_TYPE.design,
  PRODUCTION: PLAN_TYPE.production,
};

export const PLAN_TYPE_DOMAIN_TO_DTO: Record<PlanType, PlanDtoType> = {
  [PLAN_TYPE.design]: "DESIGN",
  [PLAN_TYPE.production]: "PRODUCTION",
};

export const PLAN_TYPE_DOMAIN_TO_UI: Record<PlanType, PlanUiType> = {
  [PLAN_TYPE.design]: PLAN_UI_TYPE.design,
  [PLAN_TYPE.production]: PLAN_UI_TYPE.production,
};

export const PLAN_TYPE_UI_TO_DOMAIN: Record<PlanUiType, PlanType> = {
  [PLAN_UI_TYPE.design]: PLAN_TYPE.design,
  [PLAN_UI_TYPE.production]: PLAN_TYPE.production,
};
