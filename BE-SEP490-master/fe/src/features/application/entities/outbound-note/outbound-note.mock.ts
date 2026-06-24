import {
  type OutboundNoteCreateContextDomain,
  type OutboundNoteUpdateContextDomain,
  type OutboundNoteBaseTableDomain,
  type OutboundNoteBaseDetailDomain,
  type OutboundNoteTableResponseDomain,
  type OutboundNoteDetailResponseDomain,
} from "./outbound-note.model";
import { APPLICATION_TYPE, APPLICATION_STATUS } from "../application";
import { APPROVAL_STATUS } from "@/entities/approval";
import { mockItemOutboundTable } from "@/entities/item-outbound";
import { mockSketchDetail } from "@/entities/sketch";
import { mockHardGrnBaseDetail } from "../hard-grn";

const MOCK_APPLICATION_OUTBOUND_NOTE_PENDING = {
  id: "app-obn-1",
  title: "Outbound Note Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.hardGrn,
  status: APPLICATION_STATUS.pending,
  canUserApprove: true,
  createdAt: "2026-04-10",
  approvals: [{ stepNo: 1, approvalStatus: APPROVAL_STATUS.pending }],
};

const MOCK_APPLICATION_OUTBOUND_NOTE_APPROVED = {
  id: "app-obn-2",
  title: "Outbound Note Application",
  createdBy: { userId: "u2", fullName: "jane.smith" },
  type: APPLICATION_TYPE.hardGrn,
  status: APPLICATION_STATUS.approved,
  canUserApprove: false,
  createdAt: "2026-04-09",
  approvals: [
    {
      stepNo: 1,
      approvalStatus: APPROVAL_STATUS.approved,
      approvedAt: "2026-04-11",
      comment: "Approved by BOD",
      approvedBy: { userId: "bod-1", fullName: "BOD Manager" },
    },
  ],
};

const MOCK_HARD_GRN = {
  id: "hgrn-1",
  title: "Hard GRN-2026-001",
  qc: {
    id: "qc-1",
    title: "QC-2026-001",
    softGrn: {
      id: "sgrn-1",
      title: "Soft GRN-2026-001",
      record: {
        id: "record-1",
        title: "Production Record PR-001",
        itemCategory: "material" as const,
        sketch: { id: "sketch-1", name: "Material Sketch SK-001" },
        vendor: { id: "vendor-1", name: "Vendor A" },
      },
    },
  },
};

export const mockOutboundNoteBaseTable: OutboundNoteBaseTableDomain[] = [
  {
    id: "obn-1",
    title: "Outbound Note-2026-001",
    createdAt: "2026-04-10",
    createdBy: { id: "user-1", fullName: "john.doe" },
    hardGrn: MOCK_HARD_GRN,
    note: "Xuất hàng đợt 1",
    itemCategory: "product",
    application: MOCK_APPLICATION_OUTBOUND_NOTE_PENDING,
  },
  {
    id: "obn-2",
    title: "Outbound Note-2026-002",
    createdAt: "2026-04-09",
    createdBy: { id: "user-2", fullName: "jane.smith" },
    hardGrn: {
      ...MOCK_HARD_GRN,
      id: "hgrn-2",
      title: "Hard GRN-2026-002",
    },
    note: "Xuất hàng đợt 2",
    itemCategory: "material",
    application: MOCK_APPLICATION_OUTBOUND_NOTE_APPROVED,
  },
];

export const mockOutboundNoteBaseDetail: OutboundNoteBaseDetailDomain = {
  ...mockOutboundNoteBaseTable[0],
  items: mockItemOutboundTable.map((item) => ({ ...item })),
};

export const mockOutboundNoteBaseDetailApproved: OutboundNoteBaseDetailDomain =
  {
    ...mockOutboundNoteBaseTable[1],
    items: mockItemOutboundTable.map((item, index) => ({
      ...item,
      id: `approved-${item.id}`,
      outboundNoteId: "obn-2",
      outboundNoteTitle: "Outbound Note-2026-APPROVED",
      exportedQuantity: index === 0 ? 250 : 75,
    })),
  };

export const mockOutboundNoteTableResponse: OutboundNoteTableResponseDomain = {
  outboundNoteList: mockOutboundNoteBaseTable,
  perms: {
    canViewDetail: true,
    canCreate: true,
    enableCanUserApproveFilterAtStart: false,
    enableCreateByFilterAtStart: false,
  },
};

export const mockOutboundNoteDetailResponse: OutboundNoteDetailResponseDomain =
  {
    outboundNote: mockOutboundNoteBaseDetail,
    currentStep: 1,
    needReview: true,
    sketch: mockSketchDetail,
    sketchPerms: {
      canUpdateSketch: false,
      canCreateSketch: false,
      canViewFabricDetail: false,
    },
    perms: {
      canReview: true,
      canUpdate: false,
    },
  };

export const mockOutboundNoteCreateContext: OutboundNoteCreateContextDomain = {
  hardGrns: [
    {
      id: "hgrn-1",
      title: "Hard GRN-2026-001",
      status: APPLICATION_STATUS.approved,
    },
    {
      id: "hgrn-2",
      title: "Hard GRN-2026-002",
      status: APPLICATION_STATUS.approved,
    },
  ],
  qcs: [
    {
      id: "qc-1",
      title: "QC-2026-001",
      status: APPLICATION_STATUS.approved,
    },
  ],
  products: [],
  sampleProducts: [],
  materials: [],
  sampleMaterials: [],
};

export const mockOutboundNoteUpdateContext: OutboundNoteUpdateContextDomain = {
  outboundNote: mockOutboundNoteBaseDetail,
  hardGrn: mockHardGrnBaseDetail,
  qc: null,
  sketch: mockSketchDetail,
  products: [],
  sampleProducts: [],
  materials: [],
  sampleMaterials: [],
};
