import { useState } from "react";
import { SwitchFilter } from "./SwitchFilter";

export function SwitchFilterDemo() {
  const [onlyActive, setOnlyActive] = useState(false);
  const [includeArchived, setIncludeArchived] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        alignItems: "flex-start",
      }}
    >
      <div>
        <span style={{ marginRight: 12 }}>Only Active</span>
        <SwitchFilter value={onlyActive} onChange={setOnlyActive} />
      </div>

      <div>
        <span style={{ marginRight: 12 }}>Include Archived</span>
        <SwitchFilter value={includeArchived} onChange={setIncludeArchived} />
      </div>

      <pre>
        {JSON.stringify(
          {
            onlyActive,
            includeArchived,
          },
          null,
          2,
        )}
      </pre>
    </div>
  );
}
