import { useState } from "react";
import { Textarea, TEXTAREA_VARIANTS } from "./Textarea";

export function TextareaDemo() {
  const [value, setValue] = useState("");

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        maxWidth: "500px",
        padding: "40px",
      }}
    >
      {/* Default */}
      <Textarea
        label="Default"
        placeholder="Type something..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      {/* Success */}
      <Textarea
        label="Success"
        variant={TEXTAREA_VARIANTS.success}
        placeholder="Looks good"
      />

      {/* Danger */}
      <Textarea
        label="Danger"
        variant={TEXTAREA_VARIANTS.danger}
        placeholder="Something is wrong"
      />

      {/* Error override */}
      <Textarea
        label="With Error"
        error="This field is required"
        placeholder="Trigger error style"
        required
      />

      {/* Disabled */}
      <Textarea label="Disabled" placeholder="Disabled state" disabled />
    </div>
  );
}
