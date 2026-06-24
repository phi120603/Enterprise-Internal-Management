import { mockPhaseTable } from "../phase";
import { type PlanExportDomain } from "./plan.export";
import {
  PLAN_STATUS,
  PLAN_TYPE,
  type PlanTableDomain,
  type PlanDetailDomain,
} from "./plan.model";

export const mockPlanTable: PlanTableDomain[] = [
  {
    id: "1",
    name: "Kế hoạch Xuân 2026",
    status: PLAN_STATUS.notStarted,
    type: PLAN_TYPE.design,
    progress: 0,
    spi: 0,
    ev: 0,
    pv: 0,
    pvAtDate: 0,
    description:
      "Kế hoạch sản xuất bộ sưu tập xuân với mục tiêu hoàn thiện thiết kế và định mức trước quý 2.",
    createdTime: "2026-01-10T00:00:00Z",
    updatedTime: "2026-01-10T00:00:00Z",
    startDate: "2026-01-01T00:00:00Z",
    dueDate: "2026-03-31T00:00:00Z",
    target: 50000000,
    fullName: "nguyenvan",
    project: { id: "p1", name: "Dự án Xuân" },
  },
  {
    id: "2",
    name: "Kế hoạch Hè 2026",
    status: PLAN_STATUS.inProgress,
    type: PLAN_TYPE.production,
    progress: 0.45,
    spi: 1.1,
    ev: 27000000,
    pv: 24000000,
    pvAtDate: 24000000,
    description:
      "Kế hoạch ra mẫu hè, tối ưu nguyên liệu nhẹ và chuẩn bị lịch sản xuất cho quý 3.",
    createdTime: "2026-03-15T00:00:00Z",
    updatedTime: "2026-04-01T00:00:00Z",
    startDate: "2026-04-01T00:00:00Z",
    dueDate: "2026-06-30T00:00:00Z",
    target: 60000000,
    fullName: "tranthib",
    project: { id: "p1", name: "Dự án Xuân" },
  },
];

export const mockPlanDetail: PlanDetailDomain = {
  id: "1",
  name: "Kế hoạch Xuân 2026",
  status: PLAN_STATUS.notStarted,
  type: PLAN_TYPE.design,
  spi: 0,
  ev: 0,
  pv: 0,
  pvAtDate: 0,
  createdTime: "2026-01-10T00:00:00Z",
  updatedTime: "2026-01-10T00:00:00Z",
  startDate: "2026-01-01T00:00:00Z",
  dueDate: "2026-03-31T00:00:00Z",
  target: 50000000,
  fullName: "nguyenvan",
  description:
    "Kế hoạch sản xuất bộ sưu tập xuân với mục tiêu hoàn thiện thiết kế và định mức trước quý 2.",
  project: { id: "p1", name: "Dự án Xuân" },
  progress: 0,
  phases: mockPhaseTable,
  collections: [
    {
      id: "c1",
      name: "RD Drawing 1",
      code: "RD001",
      updateAt: "2026-04-20T00:00:00Z",
      createBy: "rd_staff_1",
    },
    {
      id: "c2",
      name: "RD Drawing 2",
      code: "RD002",
      updateAt: "2026-04-20T00:00:00Z",
      createBy: "rd_staff_2",
    },
    {
      id: "c3",
      name: "RD Drawing 3",
      code: "RD003",
      updateAt: "2026-04-20T00:00:00Z",
      createBy: "rd_staff_3",
    },
  ],
};

export const mockPlanExport: PlanExportDomain[] = [
  {
    id: "1",
    name: "Kế hoạch Xuân 2026",
    startDate: "2026-01-01T00:00:00Z",
    dueDate: "2026-03-31T00:00:00Z",
    target: 50000000,
    fullName: "nguyenvan",
    description:
      "Kế hoạch sản xuất bộ sưu tập xuân với mục tiêu hoàn thiện thiết kế và định mức trước quý 2.",
  },
  {
    id: "2",
    name: "Kế hoạch Hè 2026",
    startDate: "2026-04-01T00:00:00Z",
    dueDate: "2026-06-30T00:00:00Z",
    target: 60000000,
    fullName: "tranthib",
    description:
      "Kế hoạch ra mẫu hè, tối ưu nguyên liệu nhẹ và chuẩn bị lịch sản xuất cho quý 3.",
  },
];
