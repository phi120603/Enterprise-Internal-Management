import { useState } from "react";
import { Switch, SWITCH_VARIANTS } from "./Switch";

export function SwitchDemo() {
  const [primary, setPrimary] = useState(false);
  const [success, setSuccess] = useState(true);
  const [danger, setDanger] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {/* Controlled */}
      <Switch
        label="Primary (controlled)"
        checked={primary}
        onCheckedChange={(checked) => setPrimary(checked)}
      />

      <Switch
        label="Success (controlled)"
        variant={SWITCH_VARIANTS.success}
        checked={success}
        onCheckedChange={(checked) => setSuccess(checked)}
      />

      <Switch
        label="Danger (controlled)"
        variant={SWITCH_VARIANTS.danger}
        checked={danger}
        onCheckedChange={(checked) => setDanger(checked)}
      />

      {/* Uncontrolled */}
      <Switch
        label="Ghost (uncontrolled)"
        variant={SWITCH_VARIANTS.ghost}
        defaultChecked
      />

      {/* Disabled */}
      <Switch label="Disabled" disabled />
    </div>
  );
}
