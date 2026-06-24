import { useState } from "react";
import { type DateRange } from "react-day-picker";

import { DateFilterRoot } from "./DateFilterRoot";
import { DateFilterSelect } from "./DateFilterSelect";
import { DateFilterPicker } from "./DateFilterPicker";
import { formatDateVN } from "@/utils";

export function DateFilterDemo() {
  const [range, setRange] = useState<DateRange | undefined>();

  function handleChange(selectedRange: DateRange | undefined) {
    setRange(selectedRange);

    // simulate API call
    console.log("API range:", selectedRange);
  }

  return (
    <DateFilterRoot value={range} onChange={handleChange}>
      <div
        style={{
          maxWidth: 360,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <DateFilterSelect />

        <DateFilterPicker />

        <div
          style={{
            padding: 12,
            border: "1px solid var(--ui-border)",
            borderRadius: 6,
            fontSize: 13,
          }}
        >
          <div>
            <strong>From:</strong>{" "}
            {range?.from ? formatDateVN(range.from) : "-"}
          </div>

          <div>
            <strong>To:</strong> {range?.to ? formatDateVN(range.to) : "-"}
          </div>
        </div>
      </div>
    </DateFilterRoot>
  );
}
