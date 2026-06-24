import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import clsx from "clsx";
import {
  Switch,
  SWITCH_VARIANTS,
  type SwitchVariant,
} from "../../../ui/switch";
import styles from "./SwitchGroupFilter.module.css";
import { type FilterComponentProps } from "../FilterComponentProps";
import { getFirstFocusable } from "@/utils";
import { type ComponentHandle } from "@/types";
import { useFilterItemRowContext } from "../FilterItemRowContext";

export type SwitchFilterOption<T = string> = {
  label: string;
  value: T;
  disabled?: boolean;
};

export const SWITCH_GROUP_FILTER_DIRECTIONS = {
  vertical: "vertical",
  horizontal: "horizontal",
} as const;

export type SwitchGroupFilterDirection =
  (typeof SWITCH_GROUP_FILTER_DIRECTIONS)[keyof typeof SWITCH_GROUP_FILTER_DIRECTIONS];

type SwitchGroupFilterProps<T = string> = FilterComponentProps<T[]> & {
  options: readonly SwitchFilterOption<T>[];

  variant?: SwitchVariant;

  direction?: SwitchGroupFilterDirection;
  columns?: number;

  selectAll?: boolean;

  maxHeight?: number | string;

  className?: string;
};

export const SwitchGroupFilter = forwardRef(function SwitchGroupFilter<
  T extends string | number,
>(
  {
    options,
    value: values = [],
    onChange,
    disabled,
    variant = SWITCH_VARIANTS.primary,
    direction = SWITCH_GROUP_FILTER_DIRECTIONS.vertical,
    columns,
    selectAll = false,
    maxHeight,
    className,
  }: SwitchGroupFilterProps<T>,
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
        <Switch
          label="Select All"
          variant={variant}
          disabled={disabled}
          checked={allSelected}
          onCheckedChange={toggleAll}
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
          <Switch
            key={String(option.value)}
            label={option.label}
            variant={variant}
            disabled={disabled || option.disabled}
            checked={isChecked(option.value)}
            onCheckedChange={(checked) => toggle(option.value, checked)}
          />
        ))}
      </div>
    </div>
  );
}) as <T extends string | number>(
  props: SwitchGroupFilterProps<T> & {
    ref?: React.Ref<ComponentHandle>;
  },
) => React.ReactElement;
