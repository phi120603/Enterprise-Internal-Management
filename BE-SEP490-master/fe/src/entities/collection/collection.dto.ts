import { type DraftTableDto } from "@/entities/draft";

export type CollectionUserDto = {
  userID: string;
  fullName: string;
};

export type CollectionPlanDto = {
  planId: string;
  planName: string;
};

type CollectionBaseDto = {
  id: string;
  drawingName: string;
  drawingCode: string;
  createAt: string;
  updateAt: string;
  createBy: CollectionUserDto;
  planId: string;
  planName: string;
  drafts: DraftTableDto[];
};

export type CollectionTableDto = CollectionBaseDto;

export type CollectionDetailDto = CollectionBaseDto;

export type CollectionTablePerms = {
  canViewDrawingDetail: boolean;
  canCreateDrawing: boolean;
};

export type CollectionDetailPerms = {
  canUpdateDrawing: boolean;
  canCreateDrawing: boolean;
  canViewDraftDetail: boolean;
  canCreateDraft: boolean;
};

export type CollectionTableDtoResponse = {
  drawingList: CollectionTableDto[];
  perms: CollectionTablePerms;
};

export type CollectionDetailDtoResponse = {
  drawing: CollectionDetailDto;
  perms: CollectionDetailPerms;
};

export type CollectionCreateContextDtoResponse = {
  designPlans: CollectionPlanDto[];
};

export type CollectionUpdateContextDtoResponse = {
  drawing: CollectionDetailDto;
};

export type CollectionCreateDto = {
  planId: string;
  drawingName: string;
  drawingCode: string;
};

export type CollectionUpdateDto = {
  drawingName: string;
  drawingCode: string;
};

export type CollectionBulkCreateDto = CollectionCreateDto;

export type CollectionExportDto = CollectionBaseDto;
