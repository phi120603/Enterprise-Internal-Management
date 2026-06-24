export type ExecutionAssigneeDomain = {
  userId: string;
  fullName: string;
};

export type ExecutionDomain = {
  id: string;
  taskId?: string;
  name: string;
  createdTime: string;
  progress: number;
  startDate: string;
  dueDate: string;
  note: string;
  assignee: ExecutionAssigneeDomain;
};
