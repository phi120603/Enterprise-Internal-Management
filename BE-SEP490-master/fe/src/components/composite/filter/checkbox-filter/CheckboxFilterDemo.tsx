import { useState } from "react";
import { CheckboxFilter } from "./CheckboxFilter";

export function CheckboxFilterDemo() {
  const [value, setValue] = useState(false);

  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 320 }}>
      <CheckboxFilter
        label="Include archived"
        value={value}
        onChange={setValue}
      />

      <div>Value: {String(value)}</div>
    </div>
  );
}
