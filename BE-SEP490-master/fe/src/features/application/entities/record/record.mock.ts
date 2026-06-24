import { type RecordExportDomain } from "./record.export";
import {
  type RecordTableResponseDomain,
  type RecordDetailResponseDomain,
  type RecordTableDomain,
  type RecordDetailDomain,
} from "./record.model";
import { APPLICATION_TYPE, APPLICATION_STATUS } from "../application";
import { APPROVAL_STATUS } from "@/entities/approval";
import { mockSketchDetail } from "@/entities/sketch";

const MOCK_APPLICATION_RECORD = {
  id: "app-record-1",
  title: "Record Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.record,
  status: APPLICATION_STATUS.pending,
  canUserApprove: true,
  createdAt: "2026-04-10",
  approvals: [{ stepNo: 1, approvalStatus: APPROVAL_STATUS.pending }],
};

export const mockRecordTable: RecordTableDomain[] = [
  {
    id: "1",
    title: "Hợp đồng Dự án A",
    createdAt: "2026-01-15T08:00:00Z",
    createdBy: { userId: "u1", name: "Nguyễn Văn A" },
    type: "contract",
    itemCategory: "product",
    vendor: {
      id: "v1",
      name: "Nhà sản xuất X",
      address: "123 Đường A",
      description: "",
      phone: "0901234567",
      type: "subcontractor",
      status: "active",
      createdAt: "2025-01-01T00:00:00Z",
    },
    technicalSketch: {
      id: "s1",
      name: "Bản kỹ thuật 001",
      status: "approved",
      type: "Thiết kế mẫu",
    },
    application: MOCK_APPLICATION_RECORD,
    isSoftGrnCreated: false,
  },
  {
    id: "2",
    title: "Hợp đồng Dự án B",
    createdAt: "2026-02-10T09:00:00Z",
    createdBy: { userId: "u2", name: "Trần Thị B" },
    type: "contract",
    itemCategory: "material",
    vendor: {
      id: "v2",
      name: "Nhà cung cấp Y",
      address: "456 Đường B",
      description: "",
      phone: "0902345678",
      type: "supplier",
      status: "active",
      createdAt: "2025-01-01T00:00:00Z",
    },
    technicalSketch: {
      id: "s2",
      name: "Bản kỹ thuật 002",
      status: "approved",
      type: "Thiết kế mẫu",
    },
    application: MOCK_APPLICATION_RECORD,
    isSoftGrnCreated: true,
  },
  {
    id: "3",
    title: "QTTU-001",
    createdAt: "2026-03-05T10:00:00Z",
    createdBy: { userId: "u1", name: "Nguyễn Văn A" },
    type: "qttu",
    itemCategory: "product",
    vendor: {
      id: "",
      name: "Nhà sản xuất tạm thời",
      address: "",
      description: "",
      phone: "",
      type: "subcontractor",
      status: "active",
      createdAt: "2025-01-01T00:00:00Z",
    },
    technicalSketch: {
      id: "s3",
      name: "Bản kỹ thuật 003",
      status: "submitted",
      type: "Thiết kế mẫu",
    },
    application: MOCK_APPLICATION_RECORD,
    isSoftGrnCreated: false,
  },
  {
    id: "4",
    title: "QTTU-002",
    createdAt: "2026-03-20T11:00:00Z",
    createdBy: { userId: "u3", name: "Lê Văn C" },
    type: "qttu",
    itemCategory: "material",
    vendor: {
      id: "v3",
      name: "Nhà cung cấp Z",
      address: "789 Đường C",
      description: "",
      phone: "0903456789",
      type: "supplier",
      status: "active",
      createdAt: "2025-01-01T00:00:00Z",
    },
    technicalSketch: {
      id: "s4",
      name: "Bản kỹ thuật 004",
      status: "submitted",
      type: "Thiết kế mẫu",
    },
    application: MOCK_APPLICATION_RECORD,
    isSoftGrnCreated: false,
  },
];

export const mockRecordDetail: RecordDetailDomain = {
  id: "1",
  title: "Hợp đồng Dự án A",
  createdAt: "2026-01-15T08:00:00Z",
  createdBy: { userId: "u1", name: "Nguyễn Văn A" },
  type: "contract",
  itemCategory: "product",
  vendor: {
    id: "v1",
    name: "Nhà sản xuất X",
    address: "123 Đường A",
    description: "",
    phone: "0901234567",
    type: "subcontractor",
    status: "active",
    createdAt: "2025-01-01T00:00:00Z",
  },
  technicalSketch: {
    id: "s1",
    name: "Bản kỹ thuật 001",
    status: "approved",
    type: "Thiết kế mẫu",
  },
  application: MOCK_APPLICATION_RECORD,
  paymentAmount: 50000000,
};

export const mockRecordTableResponse: RecordTableResponseDomain = {
  recordList: mockRecordTable,
  perms: {
    canViewDetail: true,
    canCreate: true,
    enableCanUserApproveFilterAtStart: false,
    enableCreateByFilterAtStart: false,
  },
};

export const mockRecordDetailResponse: RecordDetailResponseDomain = {
  record: mockRecordDetail,
  currentStep: 1,
  needReview: true,
  sketch: {
    sketch: mockSketchDetail,
    perms: {
      canCreateSketch: false,
      canUpdateSketch: false,
      canViewFabricDetail: false,
    },
  },
  perms: {
    canReview: true,
  },
};

export const mockRecordExport: RecordExportDomain[] = [
  {
    id: "1",
    name: "Hợp đồng Dự án A",
    createdAt: "2026-01-15T08:00:00Z",
    type: "Hợp đồng",
    itemCategory: "Sản phẩm",
    vendorName: "Nhà sản xuất X",
  },
  {
    id: "2",
    name: "Hợp đồng Dự án B",
    createdAt: "2026-02-10T09:00:00Z",
    type: "Hợp đồng",
    itemCategory: "Nguyên liệu",
    vendorName: "Nhà cung cấp Y",
  },
  {
    id: "3",
    name: "QTTU-001",
    createdAt: "2026-03-05T10:00:00Z",
    type: "Quyết toán tạm ứng (QTTU)",
    itemCategory: "Sản phẩm",
    vendorName: "Nhà sản xuất tạm thời",
  },
  {
    id: "4",
    name: "QTTU-002",
    createdAt: "2026-03-20T11:00:00Z",
    type: "Quyết toán tạm ứng (QTTU)",
    itemCategory: "Nguyên liệu",
    vendorName: "Nhà cung cấp Z",
  },
];
