import {
  APPLICATION_STATUS,
  APPLICATION_TYPE,
  type ApplicationStatus,
  type ApplicationType,
} from "./application.model";
import { SORT_OPTION_TYPES, type SortConfig } from "@/types";
import { type DateRange } from "react-day-picker";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

const APP = LOCALE_KEYS.application;

export type ApplicationFormData = {
  title: string;
  creator: string;
  type: ApplicationType;
  status: ApplicationStatus;
  createdAt: string;
};

export const DEFAULT_APPLICATION_FORM: ApplicationFormData = {
  title: "",
  creator: "",
  type: APPLICATION_TYPE.proposal,
  status: APPLICATION_STATUS.pending,
  createdAt: "",
};

export type ApplicationFilters = {
  name?: string;
  creatorName?: string;
  type?: ApplicationType;
  status?: ApplicationStatus;
  createdAt?: DateRange;
  canReview?: boolean;
  approvalStep?: number;
};

export type ApplicationSortField =
  | "title"
  | "creator"
  | "type"
  | "status"
  | "createdAt"
  | "approvalStep";

export const APPLICATION_SORT_CONFIG = [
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
    label: translateKey(APP.labels.type),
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
] satisfies SortConfig<ApplicationSortField>[];
