import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

export const SORT_DIRECTION = {
  ascending: "asc",
  descending: "desc",
} as const;

export type SortDirection =
  (typeof SORT_DIRECTION)[keyof typeof SORT_DIRECTION];

export type Sort<TField extends string = string> = {
  field: TField;
  direction: SortDirection;
};

export const SORT_OPTION_TYPES = {
  default: "default",
  time: "time",
  number: "number",
  text: "text",
} as const;

export type SortConfig<TSort extends string> = {
  field: TSort;
  label: string;
  optionType?: SortOptionType;
  stacked?: boolean;
};

export type SortOptionType =
  (typeof SORT_OPTION_TYPES)[keyof typeof SORT_OPTION_TYPES];

const SORT_KEY = LOCALE_KEYS.sort;

export const SORT_OPTIONS = {
  get default() {
    return [
      { label: translateKey(SORT_KEY.none), value: null },
      {
        label: translateKey(SORT_KEY.ascending),
        value: SORT_DIRECTION.ascending as SortDirection,
      },
      {
        label: translateKey(SORT_KEY.descending),
        value: SORT_DIRECTION.descending as SortDirection,
      },
    ] as const;
  },

  get time() {
    return [
      { label: translateKey(SORT_KEY.none), value: null },
      {
        label: translateKey(SORT_KEY.newest),
        value: SORT_DIRECTION.descending as SortDirection,
      },
      {
        label: translateKey(SORT_KEY.oldest),
        value: SORT_DIRECTION.ascending as SortDirection,
      },
    ] as const;
  },

  get number() {
    return [
      { label: translateKey(SORT_KEY.none), value: null },
      {
        label: translateKey(SORT_KEY.smallest),
        value: SORT_DIRECTION.ascending as SortDirection,
      },
      {
        label: translateKey(SORT_KEY.largest),
        value: SORT_DIRECTION.descending as SortDirection,
      },
    ] as const;
  },

  get text() {
    return [
      { label: translateKey(SORT_KEY.none), value: null },
      {
        label: translateKey(SORT_KEY.az),
        value: SORT_DIRECTION.ascending as SortDirection,
      },
      {
        label: translateKey(SORT_KEY.za),
        value: SORT_DIRECTION.descending as SortDirection,
      },
    ] as const;
  },
} as const;
