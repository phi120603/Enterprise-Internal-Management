import { type TaskUi } from "../task";

export const PHASE_UI_STATUS = {
  notStarted: "Chưa bắt đầu",
  inProgress: "Đang thực hiện",
  done: "Hoàn thành",
} as const;

export type PhaseUiStatus =
  (typeof PHASE_UI_STATUS)[keyof typeof PHASE_UI_STATUS];

type PhaseBaseUi = {
  id: string;
  name: string;
  createdTime: string;
  status: PhaseUiStatus;
  progress: string;
  startDate: string;
  dueDate: string;
};

export type PhaseTableUi = PhaseBaseUi & {
  taskCount: string;
};

export type PhaseDetailUi = PhaseBaseUi & {
  tasks: TaskUi[];
};

export type PhaseTableResponseUi = {
  phaseList: PhaseTableUi[];
};

export type PhaseDetailResponseUi = {
  phase: PhaseDetailUi;
};
