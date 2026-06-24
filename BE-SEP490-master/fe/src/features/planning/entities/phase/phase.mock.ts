import { mockTaskList } from "../task";
import { type PhaseExportDomain } from "./phase.export";
import { type PhaseDetailDomain, type PhaseTableDomain } from "./phase.model";

export const mockPhaseTable: PhaseTableDomain[] = [
  {
    id: "1",
    name: "Nghiên cứu và Phát triển",
    createdTime: "2026-01-10T00:00:00Z",
    status: "inProgress",
    startDate: "2026-01-01T00:00:00Z",
    dueDate: "2026-02-15T00:00:00Z",
    progress: 0.6,
    taskCount: 2,
  },
  {
    id: "2",
    name: "Giai đoạn triển khai",
    createdTime: "2026-03-15T00:00:00Z",
    status: "notStarted",
    startDate: "2026-03-16T00:00:00Z",
    dueDate: "2026-04-30T00:00:00Z",
    progress: 0,
    taskCount: 0,
  },
];

export const mockPhaseDetail: PhaseDetailDomain = {
  id: "1",
  name: "Nghiên cứu và Phát triển",
  createdTime: "2026-01-10T00:00:00Z",
  status: "inProgress",
  startDate: "2026-01-01T00:00:00Z",
  dueDate: "2026-02-15T00:00:00Z",
  progress: 0,
  tasks: mockTaskList,
};

export const mockPhaseExport: PhaseExportDomain[] = [
  {
    id: "1",
    name: "Nghiên cứu và Phát triển",
    status: "inProgress",
    description:
      "Tổng hợp yêu cầu và phân bổ nguồn lực cho giai đoạn đầu tiên.",
  },
  {
    id: "2",
    name: "Sản xuất mẫu",
    status: "notStarted",
    description: "Tiến hành thực hiện các đầu việc theo kế hoạch được duyệt.",
  },
];
