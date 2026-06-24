export type ExecutionAssigneeDto = {
  userId: string;
  fullName: string;
};

export type ExecutionDto = {
  id: string;
  taskId: string;
  executionName: string;
  progress: number;
  createdTime: string;
  startDate: string;
  dueDate: string;
  note: string;
  assignee: ExecutionAssigneeDto;
};

export type ExecutionCreateDto = {
  taskId: string;
  executionName: string;
  progress: number;
  startDate: string;
  dueDate: string;
  note: string;
};

export type ExecutionExportDto = ExecutionDto;
