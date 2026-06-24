import { type PhaseTableDomain } from "../phase";

export type PlanCollectionDomain = {
  id: string;
  name: string;
  code: string;
  updateAt: string;
  createBy: string;
};

export const PLAN_STATUS = {
  notStarted: "notStarted",
  inProgress: "inProgress",
  done: "done",
} as const;

export type PlanStatus = (typeof PLAN_STATUS)[keyof typeof PLAN_STATUS];

export const PLAN_TYPE = {
  design: "design",
  production: "production",
} as const;

export type PlanType = (typeof PLAN_TYPE)[keyof typeof PLAN_TYPE];

export type PlanProjectDomain = {
  id: string;
  name: string;
};

type PlanBaseDomain = {
  id: string;
  name: string;
  status: PlanStatus;
  type: PlanType;
  designPlanId?: string | null;
  description: string;
  progress: number;
  spi: number;
  ev: number;
  pv: number;
  pvAtDate: number;
  createdTime: string;
  updatedTime: string;
  startDate: string;
  dueDate: string;
  target: number;
  fullName: string;
  project: PlanProjectDomain;
};

export type PlanTableDomain = PlanBaseDomain;

export type PlanDetailDomain = PlanBaseDomain & {
  progress: number;
  phases: PhaseTableDomain[];
  collections: PlanCollectionDomain[];
};

export type PlanDetailPermsDomain = {
  canUpdatePlan: boolean;
  canCreatePhase: boolean;
  canViewPhaseDetail: boolean;
  canUpdatePhase: boolean;
  canCreateTask: boolean;
  canViewTaskDetail: boolean;
  canUpdateTask: boolean;
  canUpdateProductivity: boolean;
  canViewDrawingDetail: boolean;
  canCreateDrawing: boolean;
};

export type PlanTableResponseDomain = {
  planList: PlanTableDomain[];
};

export type PlanDetailResponseDomain = {
  plan: PlanDetailDomain;
  perms: PlanDetailPermsDomain;
};

export type PlanCreateContextDomain = {
  designPlan: PlanDetailDomain | null;
};
