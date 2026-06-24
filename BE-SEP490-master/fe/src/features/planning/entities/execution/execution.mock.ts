import { type ExecutionExportDomain } from "./execution.export";
import { type ExecutionDomain } from "./execution.model";

export const mockExecutionList: ExecutionDomain[] = [
  {
    id: "1",
    name: "Cat mau dot 1",
    createdTime: "2026-01-05T08:00:00Z",
    progress: 0.45,
    startDate: "2026-01-05T00:00:00Z",
    dueDate: "2026-01-10T00:00:00Z",
    note: "Dang theo doi tien do cat mau.",
    assignee: {
      userId: "u-01",
      fullName: "nguyenvan",
    },
  },
];

export const mockExecutionExport: ExecutionExportDomain[] = [
  {
    id: "1",
    name: "Cat mau dot 1",
    progress: 45,
    startDate: "2026-01-05T00:00:00Z",
    dueDate: "2026-01-10T00:00:00Z",
    note: "Dang theo doi tien do cat mau.",
    assignee: "nguyenvan",
  },
];
