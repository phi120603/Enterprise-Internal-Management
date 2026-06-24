import { type SketchTableUi } from "../sketch";
import {
  type DraftDetailPermsDomain,
  type DraftTablePermsDomain,
} from "./draft.model";

export const DRAFT_UI_STATUS = {
  editing: "Đang chỉnh sửa",
  submitted: "Đã nộp",
  rejected: "Bị từ chối",
  rejectedByHod: "Bị từ chối bởi HOD",
  approved: "Đã phê duyệt",
} as const;

export type DraftUiStatus =
  (typeof DRAFT_UI_STATUS)[keyof typeof DRAFT_UI_STATUS];

export type DraftCreatedByUi = {
  userId: string;
  fullName: string;
};

type DraftBaseUi = {
  id: string;
  name: string;
  collection: string;
  proposalId: string;
  version: number;
  status: DraftUiStatus;
  imageUrl?: string;
  createAt: string;
  updateAt: string;
  createBy: DraftCreatedByUi;
  createByName: string;
  sketches: SketchTableUi[];
};

export type DraftTableUi = DraftBaseUi;

export type DraftDetailUi = DraftBaseUi & {
  description: string;
};

export type DraftTableResponseUi = {
  draftList: DraftTableUi[];
  perms: DraftTablePermsDomain;
};

export type DraftDetailResponseUi = {
  draft: DraftDetailUi;
  perms: DraftDetailPermsDomain;
};
