import { SelectField, type SelectOption } from "../../select-field";
import {
  DATE_FILTER_TYPES,
  type DateFilterType,
  useDateFilter,
} from "./DateFilterContext";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib/i18n/locale";

const C = LOCALE_KEYS.common;

export function DateFilterSelect() {
  const { type, setType, reset } = useDateFilter();

  const options: SelectOption<DateFilterType>[] = [
    {
      label: translateKey(C.dateFilterTypes.single),
      value: DATE_FILTER_TYPES.single,
    },
    {
      label: translateKey(C.dateFilterTypes.range),
      value: DATE_FILTER_TYPES.range,
    },
    {
      label: translateKey(C.dateFilterTypes.preset),
      value: DATE_FILTER_TYPES.preset,
    },
  ];

  const selected = options.find((option) => option.value === type) ?? null;

  function handleChange(option: SelectOption<DateFilterType> | null) {
    if (!option) return;

    reset();
    setType(option.value);
  }

  return (
    <SelectField
      options={options}
      value={selected}
      onChange={handleChange}
      isSearchable={false}
    />
  );
}
