import { useState } from "react";
import { PresetDatePicker } from "./PresetDatePicker";
import { type DateRange } from "react-day-picker";

import { DATE_PRESETS, type DatePresetValue } from "./datePresets";
import { formatDateVN } from "@/utils";

export function PresetDatePickerDemo() {
  // Case 1: presets NOT provided
  const [preset, setPreset] = useState<DatePresetValue | undefined>();
  const [range, setRange] = useState<DateRange | undefined>();

  function handleChange(
    nextPreset: DatePresetValue | undefined,
    nextRange: DateRange | undefined,
  ) {
    setPreset(nextPreset);
    setRange(nextRange);
  }

  // Case 2: presets PROVIDED
  const [presetWithList, setPresetWithList] = useState<
    DatePresetValue | undefined
  >();
  const [rangeWithList, setRangeWithList] = useState<DateRange | undefined>();

  function handleListChange(
    nextPreset: DatePresetValue | undefined,
    nextRange: DateRange | undefined,
  ) {
    setPresetWithList(nextPreset);
    setRangeWithList(nextRange);
  }

  return (
    <div
      style={{
        maxWidth: 320,
        display: "flex",
        flexDirection: "column",
        gap: 24,
      }}
    >
      {/* presets NOT provided */}
      <div>
        <h4>Presets Prop Not Provided</h4>

        <PresetDatePicker value={preset} onChange={handleChange} fullWidth />

        <div
          style={{
            marginTop: 12,
            padding: 12,
            border: "1px solid var(--ui-border)",
            borderRadius: 6,
            fontSize: 13,
          }}
        >
          <div>
            <strong>Preset:</strong> {preset ?? "-"}
          </div>

          <div>
            <strong>From:</strong>{" "}
            {range?.from ? formatDateVN(range.from) : "-"}
          </div>

          <div>
            <strong>To:</strong> {range?.to ? formatDateVN(range.to) : "-"}
          </div>
        </div>
      </div>

      {/* presets PROVIDED */}
      <div>
        <h4>Presets Prop Provided</h4>

        <PresetDatePicker
          value={presetWithList}
          onChange={handleListChange}
          presets={[
            DATE_PRESETS.today,
            DATE_PRESETS.yesterday,
            DATE_PRESETS.lastMonth,
          ]}
          fullWidth
        />

        <div
          style={{
            marginTop: 12,
            padding: 12,
            border: "1px solid var(--ui-border)",
            borderRadius: 6,
            fontSize: 13,
          }}
        >
          <div>
            <strong>Preset:</strong> {presetWithList ?? "-"}
          </div>

          <div>
            <strong>From:</strong>{" "}
            {rangeWithList?.from ? formatDateVN(rangeWithList.from) : "-"}
          </div>

          <div>
            <strong>To:</strong>{" "}
            {rangeWithList?.to ? formatDateVN(rangeWithList.to) : "-"}
          </div>
        </div>
      </div>
    </div>
  );
}
