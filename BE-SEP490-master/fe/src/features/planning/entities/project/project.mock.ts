import { mockPlanTable } from "../plan";
import { type ProjectExportDomain } from "./project.export";
import {
  type ProjectDetailDomain,
  type ProjectTableDomain,
} from "./project.model";

export const mockProjectTable: ProjectTableDomain[] = [
  {
    id: "1",
    name: "Dự án Bộ sưu tập 2026",
    createdTime: "2026-01-10T00:00:00Z",
    description: "Dự án tổng hợp các kế hoạch thiết kế và sản xuất năm 2026.",
    planCount: 2,
  },
  {
    id: "2",
    name: "Dự án Xuất khẩu Q3",
    createdTime: "2026-03-15T00:00:00Z",
    description: "Dự án phục vụ đơn hàng xuất khẩu quý 3.",
    planCount: 1,
  },
];

export const mockProjectDetail: ProjectDetailDomain = {
  id: "1",
  name: "Dự án Bộ sưu tập 2026",
  createdTime: "2026-01-10T00:00:00Z",
  description: "Dự án tổng hợp các kế hoạch thiết kế và sản xuất năm 2026.",
  plans: mockPlanTable,
};

export const mockProjectExport: ProjectExportDomain[] = [
  {
    id: "1",
    name: "Dự án Bộ sưu tập 2026",
    createdTime: "2026-01-10T00:00:00Z",
    description: "Dự án tổng hợp các kế hoạch thiết kế và sản xuất năm 2026.",
  },
  {
    id: "2",
    name: "Dự án Xuất khẩu Q3",
    createdTime: "2026-03-15T00:00:00Z",
    description: "Dự án phục vụ đơn hàng xuất khẩu quý 3.",
  },
];
