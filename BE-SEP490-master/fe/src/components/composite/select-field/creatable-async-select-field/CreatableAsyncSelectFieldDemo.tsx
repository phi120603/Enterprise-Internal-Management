import { useState } from "react";
import { CreatableAsyncSelectField } from "./CreatableAsyncSelectField";
import { type SelectOption } from "../SelectField";

type Option = SelectOption<string>;

const ALL_OPTIONS: Option[] = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Mango", value: "mango" },
  { label: "Pineapple", value: "pineapple" },
  { label: "Grapes", value: "grapes" },
];

export function CreatableAsyncSelectFieldDemo() {
  const [value, setValue] = useState<Option | null>(null);

  const loadOptions = (inputValue: string): Promise<Option[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = ALL_OPTIONS.filter((opt) =>
          opt.label.toLowerCase().includes(inputValue.toLowerCase()),
        );
        resolve(filtered);
      }, 800); // simulate API delay
    });
  };

  return (
    <div style={{ maxWidth: 320 }}>
      <CreatableAsyncSelectField
        placeholder="Search or create fruit..."
        cacheOptions
        defaultOptions
        value={value}
        onChange={(newValue) => setValue(newValue as Option)}
        loadOptions={loadOptions}
        onCreateOption={(inputValue) => {
          const newOption = {
            label: inputValue,
            value: inputValue.toLowerCase(),
          };
          setValue(newOption);
        }}
        message="Try typing to search, or create a new option."
      />
    </div>
  );
}
