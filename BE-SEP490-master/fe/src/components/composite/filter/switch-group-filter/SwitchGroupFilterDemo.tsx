import { useState } from "react";
import {
  SWITCH_GROUP_FILTER_DIRECTIONS,
  SwitchGroupFilter,
} from "./SwitchGroupFilter";

export function SwitchGroupFilterDemo() {
  const [value, setValue] = useState<string[]>([]);

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <SwitchGroupFilter
        value={value}
        direction={SWITCH_GROUP_FILTER_DIRECTIONS.horizontal}
        onChange={setValue}
        selectAll
        options={[
          { label: "Apple", value: "apple" },
          { label: "Banana", value: "banana" },
          { label: "Orange", value: "orange" },
          { label: "Grapes", value: "grapes" },
          { label: "Mango", value: "mango" },
        ]}
      />

      <div>Selected: {value.length === 0 ? "None" : value.join(", ")}</div>
    </div>
  );
}
