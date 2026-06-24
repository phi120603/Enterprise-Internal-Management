import { useState } from "react";
import {
  SelectField,
  SELECT_VARIANTS,
  SELECT_SIZES,
  type SelectOption,
} from "./SelectField";
import { MESSAGE_VARIANTS } from "../feedback/message/Message";

type Option = SelectOption<string>;

const options: Option[] = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
];

export function SelectFieldDemo() {
  const [singleValue, setSingleValue] = useState<Option | null>(null);
  const [multiValue, setMultiValue] = useState<Option[]>([]);

  return (
    <div style={{ padding: 24, maxWidth: 500 }}>
      {/* Default */}
      <SelectField
        options={options}
        value={singleValue}
        onChange={(val) => setSingleValue(val as Option)}
        placeholder="Default select"
        message="Helper message"
        messageVariant={MESSAGE_VARIANTS.helper}
      />

      <div style={{ height: 20 }} />

      {/* Success Variant */}
      <SelectField
        options={options}
        variant={SELECT_VARIANTS.success}
        size={SELECT_SIZES.md}
        placeholder="Success variant"
        message="Looks good"
        messageVariant={MESSAGE_VARIANTS.success}
      />

      <div style={{ height: 20 }} />

      {/* Danger Variant */}
      <SelectField
        options={options}
        variant={SELECT_VARIANTS.danger}
        placeholder="Danger variant"
        message="Something is wrong"
        messageVariant={MESSAGE_VARIANTS.error}
      />

      <div style={{ height: 20 }} />

      {/* Large Full Width */}
      <SelectField
        options={options}
        size={SELECT_SIZES.lg}
        fullWidth
        placeholder="Large full width"
      />

      <div style={{ height: 20 }} />

      {/* Multi Select */}
      <SelectField
        isMulti
        options={options}
        value={multiValue}
        onChange={(val) => setMultiValue(val as Option[])}
        placeholder="Multi select"
        message="You can select multiple"
        messageVariant={MESSAGE_VARIANTS.helper}
      />
    </div>
  );
}
