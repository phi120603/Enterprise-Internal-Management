import { type PlanTableDomain } from "../plan";

type ProjectBaseDomain = {
  id: string;
  name: string;
  createdTime: string;
  description: string;
};

export type ProjectTableDomain = ProjectBaseDomain & {
  planCount: number;
};

export type ProjectDetailDomain = ProjectBaseDomain & {
  plans: PlanTableDomain[];
};

export type ProjectTablePermsDomain = {
  canViewProjectDetail: boolean;
  canCreateProject: boolean;
};

export type ProjectDetailPermsDomain = {
  canViewPlanDetail: boolean;
  canCreateDesignPlan: boolean;
  canCreateProductionPlan: boolean;
  canUpdateProject: boolean;
};

export type ProjectTableResponseDomain = {
  projectList: ProjectTableDomain[];
  perms: ProjectTablePermsDomain;
};

export type ProjectDetailResponseDomain = {
  project: ProjectDetailDomain;
  perms: ProjectDetailPermsDomain;
};

export type ProjectCreateContextDomain = {};

export type ProjectUpdateContextDomain = {};
