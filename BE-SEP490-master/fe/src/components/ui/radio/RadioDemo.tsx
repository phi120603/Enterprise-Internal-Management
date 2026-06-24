import { useState } from "react";
import { Radio, RADIO_VARIANTS, type RadioVariant } from "./Radio";

export function RadioDemo() {
  const [selected, setSelected] = useState<RadioVariant>(
    RADIO_VARIANTS.primary,
  );

  return (
    <div style={{ padding: "1.5rem" }}>
      <h3>Radio Demo</h3>

      <div style={{ display: "flex", gap: "1.5rem", marginTop: "1rem" }}>
        <Radio
          name="variant"
          value={RADIO_VARIANTS.primary}
          label="Primary"
          variant={RADIO_VARIANTS.primary}
          checked={selected === RADIO_VARIANTS.primary}
          onChange={(e) => setSelected(e.target.value as RadioVariant)}
        />

        <Radio
          name="variant"
          value={RADIO_VARIANTS.success}
          label="Success"
          variant={RADIO_VARIANTS.success}
          checked={selected === RADIO_VARIANTS.success}
          onChange={(e) => setSelected(e.target.value as RadioVariant)}
        />

        <Radio
          name="variant"
          value={RADIO_VARIANTS.danger}
          label="Danger"
          variant={RADIO_VARIANTS.danger}
          checked={selected === RADIO_VARIANTS.danger}
          onChange={(e) => setSelected(e.target.value as RadioVariant)}
        />
      </div>

      <p style={{ marginTop: "1.5rem" }}>
        Selected: <strong>{selected}</strong>
      </p>
    </div>
  );
}
