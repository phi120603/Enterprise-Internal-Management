import { forwardRef, useImperativeHandle, useRef, useEffect } from "react";
import { Input, type InputHeight } from "../../input";
import styles from "./NumberRangeFilter.module.css";
import { type FilterComponentProps } from "../FilterComponentProps";
import { getFirstFocusable } from "@/utils";
import { type ComponentHandle } from "@/types";
import { useFilterItemRowContext } from "../FilterItemRowContext";

export type NumberRangeValue = {
  min?: number;
  max?: number;
};

export type NumberRangeFilterProps = FilterComponentProps<
  NumberRangeValue | undefined
> & {
  minPlaceholder?: string;
  maxPlaceholder?: string;
  min?: number;
  max?: number;
  step?: number;
  inputHeight?: InputHeight;
};

export const NumberRangeFilter = forwardRef(function NumberRangeFilter(
  {
    value,
    onChange,
    minPlaceholder = "Min",
    maxPlaceholder = "Max",
    min,
    max,
    step,
    inputHeight,
    disabled,
  }: NumberRangeFilterProps,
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

  const minValue = value?.min;
  const maxValue = value?.max;

  function emit(nextMin?: number, nextMax?: number) {
    if (nextMin !== undefined && nextMax !== undefined && nextMin > nextMax) {
      return;
    }

    if (nextMin === undefined && nextMax === undefined) {
      onChange?.(undefined);
      return;
    }

    onChange?.({
      min: nextMin,
      max: nextMax,
    });
  }

  function handleMinChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value === "" ? undefined : Number(e.target.value);
    emit(v, maxValue);
  }

  function handleMaxChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value === "" ? undefined : Number(e.target.value);
    emit(minValue, v);
  }

  return (
    <div ref={containerRef} className={styles.container}>
      <Input
        type="number"
        value={minValue ?? ""}
        onChange={handleMinChange}
        placeholder={minPlaceholder}
        min={min}
        max={max}
        step={step}
        inputHeight={inputHeight}
        disabled={disabled}
      />

      <span className={styles.separator}>–</span>

      <Input
        type="number"
        value={maxValue ?? ""}
        onChange={handleMaxChange}
        placeholder={maxPlaceholder}
        min={min}
        max={max}
        step={step}
        inputHeight={inputHeight}
        disabled={disabled}
      />
    </div>
  );
});
