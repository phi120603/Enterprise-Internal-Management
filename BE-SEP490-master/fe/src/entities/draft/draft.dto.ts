import { type ApprovalDto } from "../approval";
import { type SketchTableDto } from "../sketch";

export type DraftDtoStatus =
  | "EDITING"
  | "SUBMITTED"
  | "REJECTED"
  | "REJECTED_BY_HOD"
  | "APPROVED";

export type DraftUserDto = {
  userID: string;
  fullName: string;
};

export type DraftCollectionDto = {
  drawingID: string;
  drawingName: string;
};

type DraftBaseDto = {
  id: string;
  draftName: string;
  drawingId: string;
  drawingID: string;
  drawingName: string;
  draftStatus: DraftDtoStatus;
  imageUrl?: string;
  versionNo: number;
  createAt: string;
  updateAt: string;
  createBy: DraftUserDto;
  technicalSketches: SketchTableDto[];
  approval: ApprovalDto[];
  proposalId: string;
  redirectToProposalReview: boolean;
};

export type DraftTableDto = DraftBaseDto;

export type DraftDetailDto = DraftBaseDto & {
  draftDescription: string;
};

export type DraftTablePerms = {
  canViewDraftDetail: boolean;
  canCreateDraft: boolean;
};

export type DraftDetailPerms = {
  canUpdateDraft: boolean;
  canCreateDraft: boolean;
  canViewTechnicalSketchDetail: boolean;
  canCreateTechnicalSketch: boolean;
};

export type DraftTableDtoResponse = {
  draftList: DraftTableDto[];
  perms: DraftTablePerms;
};

export type DraftDetailDtoResponse = {
  draft: DraftDetailDto;
  perms: DraftDetailPerms;
};

export type DraftCreateContextDtoResponse = {
  drawingList: DraftCollectionDto[];
};

export type DraftUpdateContextDtoResponse = {
  draft: DraftDetailDto;
};

export type DraftCreateDto = {
  drawingId: string;
  draftName: string;
  draftDescription: string;
};

export type DraftUpdateDto = {
  draftName: string;
  draftDescription: string;
};

export type DraftBulkCreateDto = {
  drawingId: string;
  draftName: string;
  draftDescription: string;
};

export type DraftExportDto = DraftBaseDto & {
  draftDescription: string;
};
