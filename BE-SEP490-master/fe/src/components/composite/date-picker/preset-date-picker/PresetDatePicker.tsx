import { useMemo } from "react";
import { type SingleValue } from "react-select";
import { type DateRange } from "react-day-picker";

import {
  SelectField,
  type SelectOption,
  SELECT_SIZES,
  type SelectSize,
} from "../../select-field";

import {
  createDatePresetOptions,
  type DatePresetValue,
  type ResolvablePreset,
  resolveDatePreset,
} from "./datePresets";

import { translateKey } from "@/lib/i18n/locale";
import { type ControlledProps } from "@/types";

export type PresetDatePickerChange = (
  preset: DatePresetValue | undefined,
  range: DateRange | undefined,
) => void;

type PresetDatePickerProps = Omit<
  ControlledProps<DatePresetValue | undefined>,
  "onChange"
> & {
  onChange?: PresetDatePickerChange;
  presets?: DatePresetValue[];
  size?: SelectSize;
  fullWidth?: boolean;
};

export function PresetDatePicker({
  value,
  onChange,
  presets,
  size = SELECT_SIZES.md,
  fullWidth = false,
}: PresetDatePickerProps) {
  if (presets && presets.length === 0) {
    throw new Error("PresetDatePicker: `presets` cannot be an empty array.");
  }

  const allOptions = useMemo(() => createDatePresetOptions(translateKey), []);

  const availableOptions = useMemo(() => {
    if (!presets) return allOptions;

    return allOptions.filter((o) => presets.includes(o.value));
  }, [allOptions, presets]);

  const selectedOption = useMemo(
    () => availableOptions.find((o) => o.value === value) ?? null,
    [availableOptions, value],
  );

  function handleChange(option: SingleValue<SelectOption<DatePresetValue>>) {
    if (!option) {
      onChange?.(undefined, undefined);
      return;
    }

    const preset = option.value;
    const range = resolveDatePreset(preset as ResolvablePreset);

    onChange?.(preset, range);
  }

  return (
    <SelectField<DatePresetValue>
      options={availableOptions}
      value={selectedOption}
      onChange={handleChange}
      size={size}
      fullWidth={fullWidth}
      isSearchable={false}
      isMulti={false}
    />
  );
}
