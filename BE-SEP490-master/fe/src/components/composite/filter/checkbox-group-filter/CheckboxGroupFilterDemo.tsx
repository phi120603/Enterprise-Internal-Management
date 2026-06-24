import { useState } from "react";
import {
  CheckboxGroupFilter,
  type CheckboxFilterOption,
} from "./CheckboxGroupFilter";

const statusOptions: CheckboxFilterOption<string>[] = [
  { label: "Draft", value: "draft" },
  { label: "Published", value: "published" },
  { label: "Archived", value: "archived" },
  { label: "Deleted", value: "deleted" },
];

const tagOptions: CheckboxFilterOption<string>[] = [
  { label: "Frontend", value: "frontend" },
  { label: "Backend", value: "backend" },
  { label: "DevOps", value: "devops" },
  { label: "UI", value: "ui" },
  { label: "Bug", value: "bug" },
  { label: "Feature", value: "feature" },
  { label: "Documentation", value: "docs" },
  { label: "Refactor", value: "refactor" },
];

export function CheckboxGroupFilterDemo() {
  const [status, setStatus] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [horizontal, setHorizontal] = useState<string[]>([]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 24,
        maxWidth: 500,
      }}
    >
      <div>
        <h4>Status (Select All)</h4>
        <CheckboxGroupFilter
          options={statusOptions}
          value={status}
          onChange={setStatus}
          selectAll
        />
      </div>

      <div>
        <h4>Tags (2 Columns)</h4>
        <CheckboxGroupFilter<string>
          options={tagOptions}
          value={tags}
          onChange={setTags}
          columns={2}
          selectAll
        />
      </div>

      <div>
        <h4>Horizontal Layout</h4>
        <CheckboxGroupFilter
          options={statusOptions}
          value={horizontal}
          onChange={setHorizontal}
          direction="horizontal"
        />
      </div>

      <div>
        <h4>Scrollable List</h4>
        <CheckboxGroupFilter
          options={tagOptions}
          value={tags}
          onChange={setTags}
          maxHeight={120}
        />
      </div>

      <pre>
        {JSON.stringify(
          {
            status,
            tags,
            horizontal,
          },
          null,
          2,
        )}
      </pre>
    </div>
  );
}
