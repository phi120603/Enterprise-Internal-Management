import { type FabricTableDto } from "@/features/tag/entities/fabric";
import { type ApprovalDto } from "../approval";

export type SketchDtoStatus =
  | "SUBMITTED"
  | "APPROVED"
  | "REJECTED_BY_HOD"
  | "REJECTED";

export type SketchUserDto = {
  userID: string;
  fullName: string;
};

export type SketchDraftDto = {
  draftID: string;
  draftName: string;
};

export type FabricCategorySketchDto = {
  fabricCategoryId: string;
  fabricCategoryName: string;
  fabricCategoryCode: string;
  material: string;
  quantity: number;
  unit: string;
  qualify: string;
  note: string;
};

export type FabricCategorySketchInputDto = {
  fabricCategoryId: string;
  quantity: number;
  unit: string;
  qualify: string;
  note: string;
};

type SketchBaseDto = {
  id: string;
  technicalSketchName: string;
  technicalSketchType: string;
  sketchStatus: SketchDtoStatus;
  versionNo: number;
  createAt: string;
  updateAt: string;
  createBy: SketchUserDto;
  approval: ApprovalDto[];
  draftId: string;
  draftName: string;
  qualify: string;
  note: string;
  fabricTechnicalSketches: FabricCategorySketchDto[];
  proposalId: string;
  imageUrl?: string;
  recordCreated: boolean;
  redirectToProposalReview: boolean;
};

export type SketchTableDto = SketchBaseDto;

export type SketchDetailDto = SketchBaseDto;

export type SketchTablePerms = {
  canViewTechnicalSketchDetail: boolean;
  canCreateTechnicalSketch: boolean;
};

export type SketchDetailPerms = {
  canUpdateTechnicalSketch: boolean;
  canCreateTechnicalSketch: boolean;
  canViewFabricDetail: boolean;
};

export type SketchTableDtoResponse = {
  technicalSketchList: SketchTableDto[];
  perms: SketchTablePerms;
};

export type SketchDetailDtoResponse = {
  technicalSketch: SketchDetailDto;
  perms: SketchDetailPerms;
};

export type SketchCreateContextDtoResponse = {
  draftList: SketchDraftDto[];
  fabricList: FabricTableDto[];
};

export type SketchUpdateContextDtoResponse = {
  sketch: SketchDetailDto;
  fabricList: FabricTableDto[];
};

export type SketchCreateDto = {
  technicalSketchName: string;
  technicalSketchType: string;
  qualify: string;
  note: string;
  draftId: string;
  fabrics: FabricCategorySketchInputDto[];
};

export type SketchUpdateDto = {
  technicalSketchName: string;
  technicalSketchType: string;
  qualify: string;
  note: string;
  fabrics: FabricCategorySketchInputDto[];
};

export type SketchBulkCreateDto = {
  technicalSketchName: string;
  technicalSketchType: string;
  qualify: string;
  note: string;
  draftId: string;
  fabrics: FabricCategorySketchInputDto[];
};

export type SketchExportDto = SketchBaseDto & {
  draftName: string;
  qualify: string;
  note: string;
};
