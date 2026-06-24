import { useState } from "react";
import { Select, SELECT_VARIANTS } from "./Select";

export function SelectDemo() {
  const [primaryValue, setPrimaryValue] = useState("");
  const [successValue, setSuccessValue] = useState("");
  const [dangerValue, setDangerValue] = useState("");
  const [ghostValue, setGhostValue] = useState("");
  const [longValue, setLongValue] = useState("");
  const [disabledValue, setDisabledValue] = useState("");

  const options = [
    { label: "Frontend Developer", value: "frontend" },
    { label: "Backend Developer", value: "backend" },
    { label: "Fullstack Developer", value: "fullstack" },
  ];

  const longOptions = Array.from({ length: 30 }, (_, i) => ({
    label: `Option ${i + 1}`,
    value: `option-${i + 1}`,
  }));

  return (
    <div
      style={{
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        gap: "1.5rem",
        maxWidth: "400px",
      }}
    >
      {/* Primary */}
      <div>
        <p>Primary</p>
        <Select
          value={primaryValue}
          onChange={setPrimaryValue}
          variant={SELECT_VARIANTS.primary}
          placeholder="Select role"
          options={options}
        />
      </div>

      {/* Success */}
      <div>
        <p>Success</p>
        <Select
          value={successValue}
          onChange={setSuccessValue}
          variant={SELECT_VARIANTS.success}
          placeholder="Select role"
          options={options}
        />
      </div>

      {/* Danger */}
      <div>
        <p>Danger</p>
        <Select
          value={dangerValue}
          onChange={setDangerValue}
          variant={SELECT_VARIANTS.danger}
          placeholder="Select role"
          options={options}
        />
      </div>

      {/* Ghost */}
      <div>
        <p>Ghost</p>
        <Select
          value={ghostValue}
          onChange={setGhostValue}
          variant={SELECT_VARIANTS.ghost}
          placeholder="Select role"
          options={options}
        />
      </div>

      {/* Very Long List */}
      <div>
        <p>Very Long Select (30 items)</p>
        <Select
          value={longValue}
          onChange={setLongValue}
          variant={SELECT_VARIANTS.primary}
          placeholder="Select from long list"
          options={longOptions}
        />
      </div>

      {/* Disabled */}
      <div>
        <p>Disabled</p>
        <Select
          value={disabledValue}
          onChange={setDisabledValue}
          disabled
          variant={SELECT_VARIANTS.primary}
          placeholder="Disabled select"
          options={options}
        />
      </div>
    </div>
  );
}
