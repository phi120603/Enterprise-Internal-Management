import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { type ProposalType } from "./proposal.model";
import { type ApplicationStatus } from "../application";
import { type DateRange } from "react-day-picker";

const APP = LOCALE_KEYS.application;

export type ProposalFilters = {
  name?: string;
  creatorName?: string;
  canReview?: boolean;
  approvalStep?: number;
  type?: ProposalType;
  status?: ApplicationStatus;
  createdAt?: DateRange;
};

export type ProposalSortField =
  | "title"
  | "creator"
  | "type"
  | "status"
  | "createdAt"
  | "approvalStep";

export const PROPOSAL_SORT_CONFIG = [
  {
    field: "title",
    label: translateKey(APP.labels.title),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "creator",
    label: translateKey(APP.labels.creator),
    optionType: SORT_OPTION_TYPES.text,
  },
  {
    field: "type",
    label: translateKey(APP.proposal.labels.type),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "status",
    label: translateKey(APP.labels.status),
    optionType: SORT_OPTION_TYPES.default,
  },
  {
    field: "createdAt",
    label: translateKey(APP.labels.createdAt),
    optionType: SORT_OPTION_TYPES.time,
  },
  {
    field: "approvalStep",
    label: translateKey(APP.labels.approvalStep),
    optionType: SORT_OPTION_TYPES.number,
  },
] satisfies SortConfig<ProposalSortField>[];
