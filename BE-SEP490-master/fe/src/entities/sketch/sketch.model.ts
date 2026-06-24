import { type Approval } from "../approval";

export const SKETCH_STATUS = {
  submitted: "submitted",
  approved: "approved",
  rejectedByHod: "rejectedByHod",
  rejected: "rejected",
} as const;

export type SketchStatus = (typeof SKETCH_STATUS)[keyof typeof SKETCH_STATUS];

export type SketchCreatedBy = {
  userId: string;
  fullName: string;
};

export type FabricCategorySketchDomain = {
  id: string;
  name: string;
  code: string;
  material: string;
  quantity: number;
  unit: string;
  qualify: string;
  note: string;
};

type SketchBase = {
  id: string;
  name: string;
  type: string;
  draftId: string;
  proposalId: string;
  isRecordCreated: boolean;
  status: SketchStatus;
  versionNo: number;
  imageUrl?: string;
  createAt: string;
  updateAt: string;
  createBy: SketchCreatedBy;
  draftName: string;
  qualify: string;
  note: string;
  fabrics: FabricCategorySketchDomain[];
  approvals: Approval[];
  redirectToProposalReview: boolean;
};

export type SketchTableDomain = SketchBase;

export type SketchDetailDomain = SketchBase;

export type SketchTablePermsDomain = {
  canViewSketchDetail: boolean;
  canCreateSketch: boolean;
};

export type SketchDetailPermsDomain = {
  canUpdateSketch: boolean;
  canCreateSketch: boolean;
  canViewFabricDetail: boolean;
};

export type SketchTableResponseDomain = {
  sketchList: SketchTableDomain[];
  perms: SketchTablePermsDomain;
};

export type SketchDetailResponseDomain = {
  sketch: SketchDetailDomain;
  perms: SketchDetailPermsDomain;
};

export type SketchDraftContextDomain = {
  id: string;
  name: string;
};

export type SketchFabricContextDomain = {
  id: string;
  name: string;
};

export type SketchCreateContextDomain = {
  drafts: SketchDraftContextDomain[];
  fabrics: SketchFabricContextDomain[];
};

export type SketchUpdateContextDomain = {
  sketch: SketchDetailDomain;
  fabrics: SketchFabricContextDomain[];
};
