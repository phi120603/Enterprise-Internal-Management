import {
  type QcBaseTableDomain,
  type QcBaseDetailDomain,
  type QcCreateContextDomain,
  type QcUpdateContextDomain,
  type QcTableResponseDomain,
  type QcDetailResponseDomain,
} from "./qc.model";
import { APPLICATION_TYPE, APPLICATION_STATUS } from "../application";
import { APPROVAL_STATUS } from "@/entities/approval";

const MOCK_APPLICATION_QC = {
  id: "app-qc-1",
  title: "QC Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.qc,
  status: APPLICATION_STATUS.pending,
  canUserApprove: true,
  createdAt: "2026-04-10",
  approvals: [{ stepNo: 1, approvalStatus: APPROVAL_STATUS.pending }],
};

export const mockQcBaseTable: QcBaseTableDomain[] = [
  {
    id: "1",
    title: "QC GRN-2026-001",
    createdAt: "2026-04-10",
    createdBy: { id: "user-1", fullName: "john.doe" },
    softGrn: {
      id: "1",
      title: "GRN-2026-001",
      record: {
        id: "record-1",
        title: "Production Record PR-001",
        itemCategory: "material",
        sketch: { id: "sketch-1", name: "Material Sketch SK-001" },
        vendor: { id: "vendor-1", name: "Vendor A" },
      },
    },
    replacementOrder: { id: "ro-1", title: "RO-2026-001" },
    hardGrn: { id: "hgrn-1", title: "HGRN-2026-001" },
    application: MOCK_APPLICATION_QC,
  },
  {
    id: "2",
    title: "QC GRN-2026-002",
    createdAt: "2026-04-09",
    createdBy: { id: "user-2", fullName: "jane.smith" },
    softGrn: {
      id: "2",
      title: "GRN-2026-002",
      record: {
        id: "record-2",
        title: "Production Record PR-002",
        itemCategory: "product",
        sketch: { id: "sketch-2", name: "Product Sketch SK-002" },
        vendor: { id: "vendor-2", name: "Vendor B" },
      },
    },
    replacementOrder: { id: "ro-2", title: "RO-2026-002" },
    hardGrn: { id: "hgrn-2", title: "HGRN-2026-002" },
    application: MOCK_APPLICATION_QC,
  },
  {
    id: "3",
    title: "QC GRN-2026-003",
    createdAt: "2026-04-08",
    createdBy: { id: "user-1", fullName: "john.doe" },
    softGrn: {
      id: "3",
      title: "GRN-2026-003",
      record: {
        id: "record-3",
        title: "Production Record PR-003",
        itemCategory: "material",
        sketch: { id: "sketch-3", name: "Material Sketch SK-003" },
        vendor: { id: "vendor-1", name: "Vendor A" },
      },
    },
    replacementOrder: { id: "ro-3", title: "RO-2026-003" },
    hardGrn: { id: "hgrn-3", title: "HGRN-2026-003" },
    application: MOCK_APPLICATION_QC,
  },
];

export const mockQcBaseDetailProduct: QcBaseDetailDomain = {
  id: "2",
  title: "QC GRN-2026-002",
  createdAt: "2026-04-09",
  createdBy: { id: "user-2", fullName: "jane.smith" },
  softGrn: {
    id: "2",
    title: "GRN-2026-002",
    record: {
      id: "record-2",
      title: "Production Record PR-002",
      itemCategory: "product",
      sketch: { id: "sketch-2", name: "Product Sketch SK-002" },
      vendor: { id: "vendor-2", name: "Vendor B" },
    },
  },
  application: MOCK_APPLICATION_QC,
  replacementOrder: { id: "ro-2", title: "RO-2026-002" },
  hardGrn: { id: "hgrn-2", title: "HGRN-2026-002" },
  items: [
    {
      itemId: "item-3",
      image: "",
      code: "PRD-003",
      name: "Finished Shirt",
      skuCode: "SKU-PRD-003",
      importedQuantity: 80,
      passedQuantity: 75,
      failedQuantity: 5,
      unitPrice: 5000,
      warehouseId: "wh-2",
      warehouseName: "Finished Goods Warehouse",
      itemCategory: "product",
      note: "",
      sketch: {
        id: "sketch-2",
        name: "Product Sketch SK-002",
        qualify: "Dat yeu cau mau thu",
      },
    },
    {
      itemId: "item-4",
      image: "",
      code: "PRD-004",
      name: "Finished Pants",
      skuCode: "SKU-PRD-004",
      importedQuantity: 40,
      passedQuantity: 38,
      failedQuantity: 2,
      unitPrice: 5000,
      warehouseId: "wh-2",
      warehouseName: "Finished Goods Warehouse",
      itemCategory: "product",
      note: "",
      sketch: {
        id: "sketch-2",
        name: "Product Sketch SK-002",
        qualify: "Dat yeu cau mau thu",
      },
    },
  ],
};

export const mockQcBaseDetailMaterial: QcBaseDetailDomain = {
  id: "1",
  title: "QC GRN-2026-001",
  createdAt: "2026-04-10",
  createdBy: { id: "user-1", fullName: "john.doe" },
  softGrn: {
    id: "1",
    title: "GRN-2026-001",
    record: {
      id: "record-1",
      title: "Production Record PR-001",
      itemCategory: "material",
      sketch: { id: "sketch-1", name: "Material Sketch SK-001" },
      vendor: { id: "vendor-1", name: "Vendor A" },
    },
  },
  application: MOCK_APPLICATION_QC,
  replacementOrder: { id: "ro-1", title: "RO-2026-001" },
  hardGrn: { id: "hgrn-1", title: "HGRN-2026-001" },
  items: [
    {
      itemId: "item-1",
      image: "",
      code: "MAT-001",
      name: "Cotton Body Panel",
      skuCode: "SKU-MAT-001",
      importedQuantity: 100,
      passedQuantity: 95,
      failedQuantity: 5,
      unitPrice: 5000,
      warehouseId: "wh-1",
      warehouseName: "Main Warehouse",
      itemCategory: "material",
      note: "",
      fabricCategorySketch: {
        id: "fabric-main-shell",
        name: "Main Shell Fabric",
        qualify: "Dat yeu cau vai chinh",
      },
    },
    {
      itemId: "item-2",
      image: "",
      code: "MAT-002",
      name: "Lining Panel",
      skuCode: "SKU-MAT-002",
      importedQuantity: 50,
      passedQuantity: 48,
      failedQuantity: 2,
      unitPrice: 5000,
      warehouseId: "wh-1",
      warehouseName: "Main Warehouse",
      itemCategory: "material",
      note: "",
      fabricCategorySketch: {
        id: "fabric-lining",
        name: "Inner Lining Fabric",
        qualify: "Dat yeu cau vai lot",
      },
    },
  ],
};

export const mockQcTableResponse: QcTableResponseDomain = {
  qcList: mockQcBaseTable,
  perms: {
    canViewDetail: true,
    canCreate: true,
    enableCanUserApproveFilterAtStart: false,
    enableCreateByFilterAtStart: false,
  },
};

export const mockQcDetailResponse: QcDetailResponseDomain = {
  qc: mockQcBaseDetailProduct,
  currentStep: 1,
  needReview: true,
  perms: {
    canReview: true,
    canUpdate: false,
  },
};

export const mockQcCreateContext: QcCreateContextDomain = {
  softGrns: [
    {
      id: "1",
      title: "GRN-2026-001",
      status: APPLICATION_STATUS.approved,
      qcCreated: false,
      qcApproved: false,
      roCreated: false,
      hardGrnCreated: false,
    },
    {
      id: "2",
      title: "GRN-2026-002",
      status: APPLICATION_STATUS.approved,
      qcCreated: true,
      qcApproved: true,
      roCreated: false,
      hardGrnCreated: false,
    },
  ],
};

export const mockQcUpdateContext: QcUpdateContextDomain = {
  qc: mockQcBaseDetailMaterial,
};

/** @deprecated Use mockQcBaseDetailProduct or mockQcBaseDetailMaterial */
export const mockQcBaseDetail: QcBaseDetailDomain = mockQcBaseDetailProduct;
