import { type PhaseTableDto } from "../phase";

export type PlanDtoStatus = "NOT_STARTED" | "IN_PROGRESS" | "DONE";

export type PlanDtoType = "DESIGN" | "PRODUCTION";

export type PlanCreatorDto = {
  userId: string;
  fullName: string;
};

export type PlanProjectDto = {
  projectId: string;
  projectName: string;
};

export type PlanCollectionDto = {
  id: string;
  drawingName: string;
  drawingCode: string;
  updateAt: string;
  createBy: PlanCreatorDto;
};

type PlanBaseDto = {
  id: string;
  planName: string;
  planType: PlanDtoType;
  planStatus: PlanDtoStatus;
  designPlanId?: string | null;
  planDescription: string;
  progress: number;
  spi: number;
  ev: number;
  pv: number;
  pvAtDate: number;
  createdTime: string;
  updatedTime: string;
  startDate: string;
  dueDate: string;
  budget: number;
  creator: PlanCreatorDto;
  project: PlanProjectDto;
};

export type PlanTableDto = PlanBaseDto;

export type PlanDetailDto = PlanBaseDto & {
  progress: number;
  phases: PhaseTableDto[];
  drawings: PlanCollectionDto[];
};

export type PlanDetailPerms = {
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

export type PlanTableDtoResponse = {
  planList: PlanTableDto[];
};

export type PlanDetailDtoResponse = {
  plan: PlanDetailDto;
  perms: PlanDetailPerms;
};

export type PlanCreateContextDtoResponse = {
  designPlan: PlanDetailDto;
};

export type PlanCreateDto = {
  planName: string;
  planDescription: string;
  startDate: string;
  dueDate: string;
  budget: number;
  planType: PlanDtoType;
  projectId: string;
  designPlanId?: string;
};

export type PlanUpdateDto = {
  planName: string;
  planDescription: string;
  startDate: string;
  dueDate: string;
  budget: number;
};

export type PlanExportDto = PlanBaseDto & {
  planDescription: string;
};
