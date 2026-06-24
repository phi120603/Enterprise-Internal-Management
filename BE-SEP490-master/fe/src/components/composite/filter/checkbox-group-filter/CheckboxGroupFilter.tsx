import clsx from "clsx";
import {
  Checkbox,
  CHECKBOX_VARIANTS,
  type CheckboxVariant,
} from "../../../ui/checkbox";
import styles from "./CheckboxGroupFilter.module.css";
import { type FilterComponentProps } from "../FilterComponentProps";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useMemo,
  useEffect,
} from "react";
import { type ComponentHandle } from "@/types";
import { getFirstFocusable } from "@/utils";
import { useFilterItemRowContext } from "../FilterItemRowContext";

export type CheckboxFilterOption<T = string> = {
  label: string;
  value: T;
  disabled?: boolean;
};

export const CHECKBOX_GROUP_FILTER_DIRECTIONS = {
  vertical: "vertical",
  horizontal: "horizontal",
} as const;

export type CheckboxGroupFilterDirection =
  (typeof CHECKBOX_GROUP_FILTER_DIRECTIONS)[keyof typeof CHECKBOX_GROUP_FILTER_DIRECTIONS];

type CheckboxGroupFilterProps<T = string> = FilterComponentProps<T[]> & {
  options: readonly CheckboxFilterOption<T>[];
  variant?: CheckboxVariant;
  direction?: CheckboxGroupFilterDirection;
  columns?: number;
  selectAll?: boolean;
  maxHeight?: number | string;
  className?: string;
};

export const CheckboxGroupFilter = forwardRef(function CheckboxGroupFilter<
  T = string | number,
>(
  {
    options,
    value: values = [],
    onChange,
    disabled,
    variant = CHECKBOX_VARIANTS.primary,
    direction = CHECKBOX_GROUP_FILTER_DIRECTIONS.vertical,
    columns,
    selectAll = false,
    maxHeight,
    className,
  }: CheckboxGroupFilterProps<T>,
  ref: React.Ref<ComponentHandle>,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const context = useFilterItemRowContext();

  const getFirstOption = () =>
    getFirstFocusable(
      containerRef.current?.querySelector(
        `.${styles.list}`,
      ) as HTMLElement | null,
    );

  const handle: ComponentHandle = {
    focus: () => getFirstOption()?.focus(),
    click: () => getFirstOption()?.click(),
  };

  useImperativeHandle(ref, () => handle);

  useEffect(() => {
    context?.register(handle);
  }, [context]);

  const valueSet = useMemo(() => new Set(values), [values]);

  const isChecked = (optionValue: T) => valueSet.has(optionValue);

  const toggle = (optionValue: T, checked: boolean) => {
    if (checked) {
      if (!valueSet.has(optionValue)) {
        onChange([...values, optionValue]);
      }
    } else {
      onChange(values.filter((value) => value !== optionValue));
    }
  };

  const enabledOptions = options.filter((option) => !option.disabled);
  const allValues = enabledOptions.map((option) => option.value);

  const allSelected =
    allValues.length > 0 && allValues.every((value) => valueSet.has(value));

  const toggleAll = (checked: boolean) => {
    if (checked) {
      onChange(allValues);
    } else {
      onChange([]);
    }
  };

  return (
    <div ref={containerRef} className={clsx(styles.container, className)}>
      {selectAll && (
        <Checkbox
          label="Select All"
          variant={variant}
          disabled={disabled}
          checked={allSelected}
          onChange={(e) => toggleAll(e.target.checked)}
        />
      )}

      <div
        className={clsx(
          styles.list,
          styles[direction],
          maxHeight && styles.scroll,
        )}
        style={{
          gridTemplateColumns:
            columns != null ? `repeat(${columns}, minmax(0, 1fr))` : undefined,
          maxHeight,
        }}
      >
        {options.map((option) => (
          <Checkbox
            key={String(option.value)}
            label={option.label}
            variant={variant}
            disabled={disabled || option.disabled}
            checked={isChecked(option.value)}
            onChange={(e) => toggle(option.value, e.target.checked)}
          />
        ))}
      </div>
    </div>
  );
}) as <T extends string | number>(
  props: CheckboxGroupFilterProps<T> & {
    ref?: React.Ref<ComponentHandle>;
  },
) => React.ReactElement;
