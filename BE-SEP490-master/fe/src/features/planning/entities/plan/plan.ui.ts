import { type PhaseTableUi } from "../phase";
import { type PlanDetailPermsDomain } from "./plan.model";

export type PlanCollectionUi = {
  id: string;
  name: string;
  code: string;
  updateAt: string;
  createBy: string;
};

export const PLAN_UI_STATUS = {
  notStarted: "Chưa bắt đầu",
  inProgress: "Đang thực hiện",
  done: "Hoàn thành",
} as const;

export type PlanUiStatus = (typeof PLAN_UI_STATUS)[keyof typeof PLAN_UI_STATUS];

export const PLAN_UI_TYPE = {
  design: "Thiết kế",
  production: "Sản xuất",
} as const;

export type PlanUiType = (typeof PLAN_UI_TYPE)[keyof typeof PLAN_UI_TYPE];

export type PlanProjectUi = {
  id: string;
  name: string;
};

type PlanBaseUi = {
  id: string;
  name: string;
  status: PlanUiStatus;
  type: PlanUiType;
  description: string;
  createdTime: string;
  startDate: string;
  dueDate: string;
  target: string;
  fullName: string;
  project: PlanProjectUi;
};

export type PlanTableUi = PlanBaseUi & {
  progress: string;
};

export type PlanDetailUi = PlanBaseUi & {
  progress: string;
  updatedTime: string;
  spi: string;
  ev: string;
  pv: string;
  pvAtDate: string;
  designPlanId?: string;
  phases: PhaseTableUi[];
  collections: PlanCollectionUi[];
};

export type PlanTableResponseUi = {
  planList: PlanTableUi[];
};

export type PlanDetailResponseUi = {
  plan: PlanDetailUi;
  perms: PlanDetailPermsDomain;
};
