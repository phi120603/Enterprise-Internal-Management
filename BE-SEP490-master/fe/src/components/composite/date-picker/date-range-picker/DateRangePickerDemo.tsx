import { useState } from "react";
import { type DateRange } from "react-day-picker";
import { DateRangePicker } from "./DateRangePicker";
import { formatDateVN } from "@/utils";

export function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRange | undefined>();

  return (
    <div style={{ width: 300 }}>
      <DateRangePicker value={range} onChange={setRange} />

      <div style={{ marginTop: 16, fontSize: 14 }}>
        <div>
          <strong>From:</strong> {range?.from ? formatDateVN(range.from) : "—"}
        </div>
        <div>
          <strong>To:</strong> {range?.to ? formatDateVN(range.to) : "—"}
        </div>
      </div>
    </div>
  );
}
