import { type DateRange } from "react-day-picker";
import { type SelectOption } from "../../select-field";
import { LOCALE_KEYS } from "@/locales";

export const DATE_PRESETS = {
  today: "today",
  yesterday: "yesterday",
  last7: "last7",
  last30: "last30",
  thisMonth: "thisMonth",
  lastMonth: "lastMonth",
} as const;

export type DatePresetValue = (typeof DATE_PRESETS)[keyof typeof DATE_PRESETS];

export type ResolvablePreset = DatePresetValue;

const DP = LOCALE_KEYS.common.datePresets;

type TranslateFn = (key: string) => string;

export function createDatePresetOptions(
  translate: TranslateFn,
): SelectOption<DatePresetValue>[] {
  return [
    { label: translate(DP.today), value: DATE_PRESETS.today },
    { label: translate(DP.yesterday), value: DATE_PRESETS.yesterday },
    { label: translate(DP.last7), value: DATE_PRESETS.last7 },
    { label: translate(DP.last30), value: DATE_PRESETS.last30 },
    { label: translate(DP.thisMonth), value: DATE_PRESETS.thisMonth },
    { label: translate(DP.lastMonth), value: DATE_PRESETS.lastMonth },
  ];
}

function assertNever(x: never): never {
  throw new Error("Unhandled preset: " + x);
}

export function resolveDatePreset(preset: ResolvablePreset): DateRange {
  const now = new Date();

  switch (preset) {
    case DATE_PRESETS.today:
      return { from: now, to: now };

    case DATE_PRESETS.yesterday: {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      return { from: d, to: d };
    }

    case DATE_PRESETS.last7: {
      const from = new Date();
      from.setDate(from.getDate() - 6);
      return { from, to: now };
    }

    case DATE_PRESETS.last30: {
      const from = new Date();
      from.setDate(from.getDate() - 29);
      return { from, to: now };
    }

    case DATE_PRESETS.thisMonth: {
      const from = new Date(now.getFullYear(), now.getMonth(), 1);
      return { from, to: now };
    }

    case DATE_PRESETS.lastMonth: {
      const from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const to = new Date(now.getFullYear(), now.getMonth(), 0);
      return { from, to };
    }

    default:
      return assertNever(preset);
  }
}
