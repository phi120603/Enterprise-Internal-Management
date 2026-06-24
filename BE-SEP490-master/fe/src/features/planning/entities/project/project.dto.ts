import { type PlanTableDto } from "../plan";

type ProjectBaseDto = {
  id: string;
  projectName: string;
  createdTime: string;
  description: string;
};

export type ProjectTableDto = ProjectBaseDto & {
  planCount: number;
};

export type ProjectDetailDto = ProjectBaseDto & {
  plans: PlanTableDto[];
};

export type ProjectTablePerms = {
  canViewProjectDetail: boolean;
  canCreateProject: boolean;
};

export type ProjectDetailPerms = {
  canViewPlanDetail: boolean;
  canCreateDesignPlan: boolean;
  canCreateProductionPlan: boolean;
  canUpdateProject: boolean;
};

export type ProjectTableDtoResponse = {
  projectList: ProjectTableDto[];
  perms: ProjectTablePerms;
};

export type ProjectDetailDtoResponse = {
  project: ProjectDetailDto;
  perms: ProjectDetailPerms;
};

export type ProjectCreateContextDtoResponse = {};

export type ProjectUpdateContextDtoResponse = {};

export type ProjectCreateDto = {
  projectName: string;
  projectDescription: string;
};

export type ProjectUpdateDto = {
  projectName: string;
  projectDescription: string;
};

export type ProjectExportDto = ProjectBaseDto & {
  projectDescription: string;
};
