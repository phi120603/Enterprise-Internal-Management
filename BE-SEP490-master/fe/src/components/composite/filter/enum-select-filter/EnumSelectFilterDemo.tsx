import { useState } from "react";
import { EnumSelectFilter } from "./EnumSelectFilter";
import { type SelectOption } from "../../select-field";

const statusOptions: SelectOption<string>[] = [
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Pending", value: "pending" },
];

export function EnumSelectFilterDemo() {
  const [status, setStatus] = useState<string>();

  return (
    <div style={{ width: 300 }}>
      <EnumSelectFilter
        options={statusOptions}
        value={status}
        onChange={setStatus}
        placeholder="Filter by status"
      />

      <div style={{ marginTop: 12 }}>Selected status: {status ?? "None"}</div>
    </div>
  );
}
