import { createContext, useContext } from "react";
import { type DateRange } from "react-day-picker";
import { type DatePresetValue } from "../../date-picker";

export const DATE_FILTER_TYPES = {
  preset: "preset",
  single: "single",
  range: "range",
} as const;

export type DateFilterType =
  (typeof DATE_FILTER_TYPES)[keyof typeof DATE_FILTER_TYPES];

type DateFilterContextType = {
  type: DateFilterType;
  setType: (type: DateFilterType) => void;

  date?: Date;
  setDate: (date: Date | undefined) => void;

  range?: DateRange;
  setRange: (range: DateRange | undefined) => void;

  preset?: DatePresetValue;
  setPreset: (
    preset: DatePresetValue | undefined,
    range: DateRange | undefined,
  ) => void;

  reset: () => void;
};

export const DateFilterContext = createContext<DateFilterContextType | null>(
  null,
);

export function useDateFilter() {
  const context = useContext(DateFilterContext);
  if (!context)
    throw new Error("useDateFilter must be inside DateFilterProvider");
  return context;
}
