import { useState } from "react";
import { Checkbox, CHECKBOX_VARIANTS } from "./Checkbox";

export function CheckboxDemo() {
  const [isPrimaryChecked, setIsPrimaryChecked] = useState(false);
  const [isSuccessChecked, setIsSuccessChecked] = useState(true);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Controlled */}
      <Checkbox
        label={`Primary (controlled): ${isPrimaryChecked ? "Checked" : "Unchecked"}`}
        checked={isPrimaryChecked}
        onChange={(e) => setIsPrimaryChecked(e.target.checked)}
      />

      {/* Controlled with different variant */}
      <Checkbox
        label={`Success (controlled): ${isSuccessChecked ? "Checked" : "Unchecked"}`}
        variant={CHECKBOX_VARIANTS.success}
        checked={isSuccessChecked}
        onChange={(e) => setIsSuccessChecked(e.target.checked)}
      />

      {/* Uncontrolled */}
      <Checkbox
        label="Danger (uncontrolled)"
        variant={CHECKBOX_VARIANTS.danger}
        defaultChecked={false}
      />

      {/* Disabled */}
      <Checkbox label="Disabled" disabled />
    </div>
  );
}
