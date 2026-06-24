import { DATE_FILTER_TYPES, useDateFilter } from "./DateFilterContext";
import {
  SingleDatePicker,
  DateRangePicker,
  PresetDatePicker,
} from "../../date-picker";

export function DateFilterPicker() {
  const { type, date, setDate, range, setRange, preset, setPreset } =
    useDateFilter();

  if (type === DATE_FILTER_TYPES.single) {
    return (
      <SingleDatePicker
        value={date}
        onChange={setDate}
        portal={false}
        allowViewportExpand
      />
    );
  }

  if (type === DATE_FILTER_TYPES.range) {
    return (
      <DateRangePicker
        value={range}
        onChange={setRange}
        portal={false}
        allowViewportExpand
      />
    );
  }

  if (type === DATE_FILTER_TYPES.preset) {
    return (
      <PresetDatePicker
        value={preset}
        onChange={(preset, range) => setPreset(preset, range)}
      />
    );
  }

  return null;
}
