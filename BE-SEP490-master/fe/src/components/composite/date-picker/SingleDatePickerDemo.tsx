import { useState } from "react";

import { SingleDatePicker } from "./SingleDatePicker";
import { formatDateVN } from "@/utils";

export function SingleDatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>();

  return (
    <div
      style={{
        padding: "40px",
        background: "var(--ui-bg)",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        alignItems: "flex-start",
      }}
    >
      <h2>Single Date Picker Demo</h2>

      <SingleDatePicker value={date} onChange={setDate} />

      <div>
        <strong>Selected date:</strong> {date ? formatDateVN(date) : "None"}
      </div>
    </div>
  );
}
