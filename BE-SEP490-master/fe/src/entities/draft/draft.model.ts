import { type Approval } from "../approval";
import { type SketchTableDomain } from "../sketch";

export const DRAFT_STATUS = {
  editing: "editing",
  submitted: "submitted",
  rejected: "rejected",
  rejectedByHod: "rejectedByHod",
  approved: "approved",
} as const;

export type DraftStatus = (typeof DRAFT_STATUS)[keyof typeof DRAFT_STATUS];

export type DraftCreatedBy = {
  userId: string;
  fullName: string;
};

type DraftBase = {
  id: string;
  name: string;
  collectionId: string;
  collection: string;
  proposalId: string;
  version: number;
  status: DraftStatus;
  imageUrl?: string;
  createAt: string;
  updateAt: string;
  createBy: DraftCreatedBy;
  sketches: SketchTableDomain[];
  approvals: Approval[];
  redirectToProposalReview: boolean;
};

export type DraftTableDomain = DraftBase;

export type DraftDetailDomain = DraftBase & {
  description: string;
};

export type DraftTablePermsDomain = {
  canViewDraftDetail: boolean;
  canCreateDraft: boolean;
};

export type DraftDetailPermsDomain = {
  canUpdateDraft: boolean;
  canCreateDraft: boolean;
  canViewSketchDetail: boolean;
  canCreateTechnicalSketch: boolean;
};

export type DraftTableResponseDomain = {
  draftList: DraftTableDomain[];
  perms: DraftTablePermsDomain;
};

export type DraftDetailResponseDomain = {
  draft: DraftDetailDomain;
  perms: DraftDetailPermsDomain;
};

export type DraftCollection = {
  id: string;
  name: string;
};

export type DraftCreateContextDomain = {
  collections: DraftCollection[];
};
