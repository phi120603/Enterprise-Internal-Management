import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useMemo,
  useEffect,
} from "react";
import { SelectField, type SelectOption } from "../../select-field";
import { type FilterComponentProps } from "../FilterComponentProps";
import { getFirstFocusable } from "@/utils";
import { type ComponentHandle } from "@/types";
import { useFilterItemRowContext } from "../FilterItemRowContext";

type MultiSelectFilterProps<T = string | number> = FilterComponentProps<T[]> & {
  options: readonly SelectOption<T>[];
  placeholder?: string;
};

export const MultiSelectFilter = forwardRef(function MultiSelectFilter<
  T = string | number,
>(
  {
    options,
    value: values = [],
    onChange,
    placeholder,
  }: MultiSelectFilterProps<T>,
  ref: React.Ref<ComponentHandle>,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const context = useFilterItemRowContext();

  const handle: ComponentHandle = {
    focus: () => getFirstFocusable(containerRef.current)?.focus(),
    click: () => getFirstFocusable(containerRef.current)?.click(),
  };

  useImperativeHandle(ref, () => handle);

  useEffect(() => {
    context?.register(handle);
  }, [context]);

  const valueSet = useMemo(() => new Set(values), [values]);
  const selectedOptions = useMemo(
    () => options.filter((option) => valueSet.has(option.value)),
    [options, valueSet],
  );

  function handleChange(selected: readonly SelectOption<T>[]) {
    const values = selected.map((o) => o.value);
    onChange?.(values);
  }

  return (
    <div ref={containerRef}>
      <SelectField<T, true>
        isMulti
        options={options}
        value={selectedOptions}
        onChange={handleChange}
        placeholder={placeholder}
      />
    </div>
  );
}) as <T = string | number>(
  props: MultiSelectFilterProps<T> & {
    ref?: React.Ref<{ focus(): void; click(): void }>;
  },
) => React.ReactElement;
