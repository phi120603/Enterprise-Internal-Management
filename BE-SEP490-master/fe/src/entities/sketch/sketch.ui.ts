export const SKETCH_UI_STATUS = {
  submitted: "Đã nộp",
  approved: "Duyệt",
  rejectedByHod: "Bị từ chối bởi HOD",
  rejected: "Từ chối",
} as const;

export type SketchUiStatus =
  (typeof SKETCH_UI_STATUS)[keyof typeof SKETCH_UI_STATUS];

export type SketchCreatedByUi = {
  userId: string;
  fullName: string;
};

export type FabricCategorySketchUi = {
  id: string;
  name: string;
  code: string;
  material: string;
  quantity: number;
  unit: string;
  qualify: string;
  note: string;
};

type SketchBaseUi = {
  id: string;
  name: string;
  type: string;
  proposalId: string;
  isRecordCreated: boolean;
  status: SketchUiStatus;
  versionNo: number;
  imageUrl?: string;
  createAt: string;
  updateAt: string;
  createBy: SketchCreatedByUi;
  createByName: string;
  draftName: string;
  qualify: string;
  note: string;
  fabrics: FabricCategorySketchUi[];
};

export type SketchTableUi = SketchBaseUi;

export type SketchDetailUi = SketchBaseUi;

export type SketchTablePermsUi = {
  canViewSketchDetail: boolean;
  canCreateSketch: boolean;
};

export type SketchDetailPermsUi = {
  canUpdateSketch: boolean;
  canCreateSketch: boolean;
  canViewFabricDetail: boolean;
};

export type SketchTableResponseUi = {
  sketchList: SketchTableUi[];
  perms: SketchTablePermsUi;
};

export type SketchDetailResponseUi = {
  sketch: SketchDetailUi;
  perms: SketchDetailPermsUi;
};
