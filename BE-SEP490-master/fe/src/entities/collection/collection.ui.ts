import { type DraftTableUi } from "@/entities/draft";
import {
  type CollectionDetailPermsDomain,
  type CollectionPlan,
  type CollectionTablePermsDomain,
} from "./collection.model";

export type CollectionCreatedByUi = {
  userId: string;
  fullName: string;
};

type CollectionBaseUi = {
  id: string;
  name: string;
  plan: CollectionPlan;
};

export type CollectionTableUi = CollectionBaseUi & {
  code: string;
  createAt: string;
  updateAt: string;
  createBy: CollectionCreatedByUi;
  createByName: string;
};

export type CollectionDetailUi = CollectionBaseUi & {
  code: string;
  createAt: string;
  updateAt: string;
  createBy: CollectionCreatedByUi;
  createByName: string;
  drafts: DraftTableUi[];
};

export type CollectionTableResponseUi = {
  collectionList: CollectionTableUi[];
  perms: CollectionTablePermsDomain;
};

export type CollectionDetailResponseUi = {
  collection: CollectionDetailUi;
  perms: CollectionDetailPermsDomain;
};
