import {
  type SoftGrnCreateContextDomain,
  type SoftGrnUpdateContextDomain,
  type SoftGrnTableDomain,
  type SoftGrnDetailDomain,
  type SoftGrnTableResponseDomain,
  type SoftGrnDetailResponseDomain,
} from "./soft-grn.model";
import { APPLICATION_TYPE, APPLICATION_STATUS } from "../application";
import { APPROVAL_STATUS } from "@/entities/approval";
import { mockRecordDetail } from "../record/record.mock";
import {
  mockSketchDetail,
  type SketchDetailResponseDomain,
} from "@/entities/sketch";

const MOCK_SKETCH_RESPONSE: SketchDetailResponseDomain = {
  sketch: mockSketchDetail,
  perms: {
    canCreateSketch: false,
    canUpdateSketch: false,
    canViewFabricDetail: true,
  },
};

const MOCK_APPLICATION_SOFT_GRN = {
  id: "app-sgrn-1",
  title: "Soft GRN Application",
  createdBy: { userId: "u1", fullName: "john.doe" },
  type: APPLICATION_TYPE.softGrn,
  status: APPLICATION_STATUS.pending,
  canUserApprove: true,
  createdAt: "2026-04-10",
  approvals: [{ stepNo: 1, approvalStatus: APPROVAL_STATUS.pending }],
};

export const mockSoftGrnTable: SoftGrnTableDomain[] = [
  {
    id: "1",
    title: "GRN-2026-001",
    createdAt: "2026-04-10T10:30:00Z",
    createdBy: {
      id: "user-1",
      fullName: "john.doe",
    },
    record: {
      id: "record-1",
      title: "Production Record PR-001",
      itemCategory: "material",
      sketch: { id: "sketch-1", name: "Material Sketch SK-001" },
      vendor: { id: "vendor-1", name: "Vendor A" },
    },
    replacementOrder: null,
    application: MOCK_APPLICATION_SOFT_GRN,
    qcCreated: false,
    qcApproved: false,
    roCreated: false,
    hardGrnCreated: false,
  },
  {
    id: "2",
    title: "GRN-2026-002",
    createdAt: "2026-04-09T14:15:00Z",
    createdBy: {
      id: "user-2",
      fullName: "jane.smith",
    },
    record: {
      id: "record-2",
      title: "Production Record PR-002",
      itemCategory: "product",
      sketch: { id: "sketch-2", name: "Product Sketch SK-002" },
      vendor: { id: "vendor-2", name: "Vendor B" },
    },
    replacementOrder: null,
    application: MOCK_APPLICATION_SOFT_GRN,
    qcCreated: true,
    qcApproved: true,
    roCreated: false,
    hardGrnCreated: false,
  },
  {
    id: "3",
    title: "GRN-2026-003",
    createdAt: "2026-04-08T09:45:00Z",
    createdBy: {
      id: "user-1",
      fullName: "john.doe",
    },
    record: {
      id: "record-3",
      title: "Production Record PR-003",
      itemCategory: "material",
      sketch: { id: "sketch-3", name: "Material Sketch SK-003" },
      vendor: { id: "vendor-1", name: "Vendor A" },
    },
    replacementOrder: null,
    application: MOCK_APPLICATION_SOFT_GRN,
    qcCreated: true,
    qcApproved: true,
    roCreated: true,
    hardGrnCreated: false,
  },
];

export const mockSoftGrnTableResponse: SoftGrnTableResponseDomain = {
  softGrnList: mockSoftGrnTable,
  perms: {
    canViewDetail: true,
    canCreate: true,
    enableCanUserApproveFilterAtStart: false,
    enableCreateByFilterAtStart: false,
  },
};

export const mockSoftGrnCreateContext: SoftGrnCreateContextDomain = {
  records: [
    {
      id: "record-1",
      title: "Production Record PR-001",
      status: APPLICATION_STATUS.approved,
      isSoftGrnCreated: false,
    },
    {
      id: "record-2",
      title: "Production Record PR-002",
      status: APPLICATION_STATUS.approved,
      isSoftGrnCreated: false,
    },
  ],
  replacementOrders: [
    {
      id: "ro-1",
      title: "Replacement Order RO-001",
      status: APPLICATION_STATUS.approved,
      isSoftGrnCreated: false,
    },
  ],
  materialWarehouses: [
    {
      id: "wh-1",
      name: "Main Warehouse",
      warehouseType: "MATERIAL",
    },
  ],
  productWarehouses: [
    {
      id: "wh-2",
      name: "Finished Goods Warehouse",
      warehouseType: "PRODUCTION",
    },
  ],
  materials: [],
  products: [],
};

export const mockSoftGrnDetailMaterial: SoftGrnDetailDomain = {
  id: "1",
  title: "GRN-MATERIAL-001",
  createdAt: "2026-04-10T10:30:00Z",
  createdBy: {
    id: "user-1",
    fullName: "john.doe",
  },
  record: {
    id: "record-1",
    title: "Production Record PR-001",
    itemCategory: "material",
    sketch: { id: "sketch-1", name: "Material Sketch SK-001" },
    vendor: { id: "vendor-1", name: "Vendor A" },
  },
  replacementOrder: null,
  application: MOCK_APPLICATION_SOFT_GRN,
  items: [
    {
      itemId: "item-1",
      image: "",
      code: "MAT-001",
      name: "Cotton Body Panel",
      skuCode: "SKU-MAT-001",
      importedQuantity: 100,
      passedQuantity: 85,
      failedQuantity: 15,
      unitPrice: 5000,
      warehouseId: "wh-1",
      warehouseName: "Main Warehouse",
      itemCategory: "material",
      note: "Vải bị nhăn, cần sản xuất bù thêm vải chính",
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
      passedQuantity: 42,
      failedQuantity: 8,
      unitPrice: 5000,
      warehouseId: "wh-1",
      warehouseName: "Main Warehouse",
      itemCategory: "material",
      note: "Vải lót bị ố màu, cần bù số lượng vải lót",
      fabricCategorySketch: {
        id: "fabric-lining",
        name: "Inner Lining Fabric",
        qualify: "Dat yeu cau vai lot",
      },
    },
  ],
};

export const mockSoftGrnDetailProduct: SoftGrnDetailDomain = {
  id: "2",
  title: "GRN-PRODUCT-002",
  createdAt: "2026-04-09T14:15:00Z",
  createdBy: {
    id: "user-2",
    fullName: "jane.smith",
  },
  record: {
    id: "record-2",
    title: "Production Record PR-002",
    itemCategory: "product",
    sketch: { id: "sketch-2", name: "Product Sketch SK-002" },
    vendor: { id: "vendor-2", name: "Vendor B" },
  },
  replacementOrder: null,
  application: MOCK_APPLICATION_SOFT_GRN,
  items: [
    {
      itemId: "item-3",
      image: "",
      code: "PRD-003",
      name: "Finished Shirt",
      skuCode: "SKU-PRD-003",
      importedQuantity: 80,
      passedQuantity: 68,
      failedQuantity: 12,
      unitPrice: 5000,
      warehouseId: "wh-2",
      warehouseName: "Finished Goods Warehouse",
      itemCategory: "product",
      note: "Sản phẩm lỗi đường may, cần sản xuất bù áo sản phẩm",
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
      passedQuantity: 40,
      failedQuantity: 0,
      unitPrice: 5000,
      warehouseId: "wh-2",
      warehouseName: "Finished Goods Warehouse",
      itemCategory: "product",
      note: "Quần đạt yêu cầu, không cần sản xuất bù",
      sketch: {
        id: "sketch-2",
        name: "Product Sketch SK-002",
        qualify: "Dat yeu cau mau thu",
      },
    },
  ],
};

export const mockSoftGrnDetail: SoftGrnDetailDomain = mockSoftGrnDetailMaterial;

export const mockSoftGrnDetailResponse: SoftGrnDetailResponseDomain = {
  softGrn: mockSoftGrnDetail,
  sketch: MOCK_SKETCH_RESPONSE,
  currentStep: 1,
  needReview: true,
  perms: {
    canReview: true,
    canUpdate: false,
  },
};

export const mockSoftGrnUpdateContext: SoftGrnUpdateContextDomain = {
  softGrn: mockSoftGrnDetailMaterial,
  record: mockRecordDetail,
  replacementOrder: null,
  sketch: MOCK_SKETCH_RESPONSE,
  materialWarehouses: mockSoftGrnCreateContext.materialWarehouses,
  productWarehouses: mockSoftGrnCreateContext.productWarehouses,
  materials: mockSoftGrnCreateContext.materials,
  products: mockSoftGrnCreateContext.products,
  isMadeFromRecord: true,
  isMadeFromReplacementOrder: false,
};

export function getMockSoftGrnDetailById(id: string): SoftGrnDetailDomain {
  if (id === "2") {
    return mockSoftGrnDetailProduct;
  }

  return mockSoftGrnDetailMaterial;
}
