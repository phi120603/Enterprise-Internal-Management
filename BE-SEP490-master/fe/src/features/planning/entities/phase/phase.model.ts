import { type TaskDomain } from "../task";

export const PHASE_STATUS = {
  notStarted: "notStarted",
  inProgress: "inProgress",
  done: "done",
} as const;

export type PhaseStatus = (typeof PHASE_STATUS)[keyof typeof PHASE_STATUS];

type PhaseBaseDomain = {
  id: string;
  name: string;
  createdTime: string;
  status: PhaseStatus;
  progress: number;
  startDate: string;
  dueDate: string;
};

export type PhaseTableDomain = PhaseBaseDomain & {
  taskCount: number;
};

export type PhaseDetailDomain = PhaseBaseDomain & {
  tasks: TaskDomain[];
};

export type PhaseTableResponseDomain = {
  phaseList: PhaseTableDomain[];
};

export type PhaseDetailResponseDomain = {
  phase: PhaseDetailDomain;
};
