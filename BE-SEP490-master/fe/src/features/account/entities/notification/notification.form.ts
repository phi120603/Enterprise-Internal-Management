import { SORT_OPTION_TYPES, SORT_DIRECTION, type SortConfig } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

export type NotificationFormData = {
  title: string;
  detail: string;
};

export const DEFAULT_NOTIFICATION_FORM: NotificationFormData = {
  title: "",
  detail: "",
};

export type NotificationFilters = {
  title?: string;
  isRead?: boolean;
};

export type NotificationSortField = "createdAt";

export const NOTIFICATION_SORT_CONFIG: SortConfig<NotificationSortField>[] = [
  {
    field: "createdAt",
    label: translateKey(LOCALE_KEYS.common.date),
    optionType: SORT_OPTION_TYPES.time,
  },
];

export const DEFAULT_NOTIFICATION_SORTS = [
  {
    field: "createdAt" as NotificationSortField,
    direction: SORT_DIRECTION.descending,
  },
];
