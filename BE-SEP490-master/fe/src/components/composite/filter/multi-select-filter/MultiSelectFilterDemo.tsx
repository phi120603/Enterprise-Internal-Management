import { useState } from "react";
import { MultiSelectFilter } from "./MultiSelectFilter";
import { type SelectOption } from "../../select-field";
import { Button } from "../../button/Button";

const TAG_OPTIONS: SelectOption<string>[] = [
  { label: "Bug", value: "bug" },
  { label: "Feature", value: "feature" },
  { label: "Improvement", value: "improvement" },
  { label: "Documentation", value: "docs" },
  { label: "Refactor", value: "refactor" },
];

export function MultiSelectFilterDemo() {
  const [tags, setTags] = useState<string[]>([]);

  return (
    <div
      style={{ width: 320, display: "flex", flexDirection: "column", gap: 12 }}
    >
      <MultiSelectFilter
        options={TAG_OPTIONS}
        value={tags}
        onChange={setTags}
        placeholder="Select tags"
      />

      <div>
        <strong>Selected values:</strong>
        <pre>{JSON.stringify(tags, null, 2)}</pre>
      </div>

      <Button onClick={() => setTags([])}>Clear</Button>
    </div>
  );
}
