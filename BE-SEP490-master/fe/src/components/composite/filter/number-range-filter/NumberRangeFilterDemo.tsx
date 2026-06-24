import { useState } from "react";
import { NumberRangeFilter, type NumberRangeValue } from "./NumberRangeFilter";

export function NumberRangeFilterDemo() {
  const [range, setRange] = useState<NumberRangeValue>();

  return (
    <div style={{ padding: 24, maxWidth: 400 }}>
      <h3>Number Range Filter Demo</h3>

      <NumberRangeFilter
        value={range}
        onChange={setRange}
        min={0}
        max={1000}
        step={10}
      />

      <div style={{ marginTop: 16 }}>
        <strong>Current Filter:</strong>
        <pre>{JSON.stringify(range, null, 2)}</pre>
      </div>
    </div>
  );
}
