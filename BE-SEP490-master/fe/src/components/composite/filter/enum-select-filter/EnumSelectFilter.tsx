import { forwardRef, useImperativeHandle, useRef, useEffect } from "react";
import { type FilterComponentProps } from "../FilterComponentProps";
import { SelectField, type SelectOption } from "../../select-field";
import { type ComponentHandle } from "@/types";
import { getFirstFocusable } from "@/utils";
import { useFilterItemRowContext } from "../FilterItemRowContext";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type EnumSelectFilterProps<T = string | number> = FilterComponentProps<
  T | undefined
> & {
  options: readonly SelectOption<T>[];
  placeholder?: string;
  includePlaceholderOption?: boolean;
};

const SORT = LOCALE_KEYS.sort;

export const EnumSelectFilter = forwardRef(function EnumSelectFilter<
  T = string | number,
>(
  {
    options,
    value,
    onChange,
    placeholder = translateKey(SORT.none),
    includePlaceholderOption = true,
  }: EnumSelectFilterProps<T>,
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

  const normalizedOptions: readonly SelectOption<T | undefined>[] =
    includePlaceholderOption
      ? [{ label: placeholder, value: undefined }, ...options]
      : options;

  const selected =
    normalizedOptions.find((option) => option.value === value) ?? null;

  function handleChange(option: SelectOption<T | undefined> | null) {
    onChange(option?.value);
  }

  return (
    <div ref={containerRef} style={{ width: "100%" }}>
      <SelectField<T | undefined>
        fullWidth
        options={normalizedOptions}
        value={selected}
        placeholder={placeholder}
        onChange={handleChange}
      />
    </div>
  );
}) as <T = string | number>(
  props: EnumSelectFilterProps<T> & {
    ref?: React.Ref<ComponentHandle>;
  },
) => React.ReactElement;
