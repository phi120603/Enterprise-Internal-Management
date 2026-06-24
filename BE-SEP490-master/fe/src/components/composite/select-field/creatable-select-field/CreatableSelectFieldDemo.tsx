import { useState } from "react";
import { CreatableSelectField } from "./CreatableSelectField";
import { type SelectOption } from "../SelectField";

type TagOption = SelectOption<string>;

const INITIAL_OPTIONS: TagOption[] = [
  { label: "React", value: "react" },
  { label: "TypeScript", value: "typescript" },
  { label: "Node.js", value: "node" },
  { label: "CSS", value: "css" },
];

export function CreatableSelectFieldDemo() {
  const [options, setOptions] = useState<TagOption[]>(INITIAL_OPTIONS);
  const [value, setValue] = useState<TagOption | null>(null);

  const handleCreate = (inputValue: string) => {
    const newOption: TagOption = {
      label: inputValue,
      value: inputValue.toLowerCase().replace(/\s+/g, "-"),
    };

    setOptions((prev) => [...prev, newOption]);
    setValue(newOption);
  };

  return (
    <div style={{ width: 320 }}>
      <CreatableSelectField<string>
        options={options}
        value={value}
        onChange={(v) => setValue(v as TagOption)}
        onCreateOption={handleCreate}
        placeholder="Select or create a tag..."
        formatCreateLabel={(input) => `Create "${input}"`}
        noOptionsMessage={() => "No tags found"}
        fullWidth
      />
    </div>
  );
}
