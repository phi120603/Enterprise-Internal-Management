import { type TaskDto } from "../task";

export type PhaseDtoStatus = "NOT_STARTED" | "IN_PROGRESS" | "DONE";

type PhaseBaseDto = {
  id: string;
  phaseName: string;
  phaseStatus: PhaseDtoStatus;
  createdTime: string;
  startDate: string;
  dueDate: string;
  progress: number;
};

export type PhaseTableDto = PhaseBaseDto & {
  taskCount: number;
};

export type PhaseDetailDto = PhaseBaseDto & {
  tasks: TaskDto[];
};

export type PhaseTableDtoResponse = {
  phaseList: PhaseTableDto[];
};

export type PhaseDetailDtoResponse = {
  phase: PhaseDetailDto;
};

export type PhaseCreateDto = {
  planId: string;
  phaseName: string;
  startDate: string;
  dueDate: string;
};

export type PhaseUpdateDto = {
  phaseName: string;
  startDate: string;
  dueDate: string;
};

export type PhaseExportDto = PhaseBaseDto & {
  phaseDescription: string;
};
