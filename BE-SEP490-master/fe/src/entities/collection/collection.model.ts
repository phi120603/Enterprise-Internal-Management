import { type DraftTableDomain } from "@/entities/draft";

export type CollectionPlan = {
  planId: string;
  planName: string;
};

export type CollectionCreatedBy = {
  userId: string;
  fullName: string;
};

type CollectionBase = {
  id: string;
  name: string;
  plan: CollectionPlan;
};

export type CollectionTableDomain = CollectionBase & {
  code: string;
  createAt: string;
  updateAt: string;
  createBy: CollectionCreatedBy;
  drafts: DraftTableDomain[];
};

export type CollectionDetailDomain = CollectionBase & {
  code: string;
  createAt: string;
  updateAt: string;
  createBy: CollectionCreatedBy;
  drafts: DraftTableDomain[];
};

export type CollectionTablePermsDomain = {
  canViewCollectionDetail: boolean;
  canCreateCollection: boolean;
};

export type CollectionDetailPermsDomain = {
  canUpdateCollection: boolean;
  canCreateCollection: boolean;
  canViewDraftDetail: boolean;
  canCreateDraft: boolean;
};

export type CollectionTableResponseDomain = {
  collectionList: CollectionTableDomain[];
  perms: CollectionTablePermsDomain;
};

export type CollectionDetailResponseDomain = {
  collection: CollectionDetailDomain;
  perms: CollectionDetailPermsDomain;
};

export type CollectionCreateContextDomain = {
  designPlans: CollectionPlan[];
};
