import { forwardRef, useImperativeHandle, useRef, useEffect } from "react";
import { type FilterComponentProps } from "../FilterComponentProps";
import {
  Switch,
  type SwitchVariant,
  SWITCH_VARIANTS,
} from "../../../ui/switch";
import { getFirstFocusable } from "@/utils";
import { type ComponentHandle } from "@/types";
import clsx from "clsx";
import { useFilterItemRowContext } from "../FilterItemRowContext";
import styles from "./SwitchFilter.module.css";

type SwitchFilterProps = FilterComponentProps<boolean> & {
  variant?: SwitchVariant;
  className?: string;
};

export const SwitchFilter = forwardRef(function SwitchFilter(
  {
    value,
    onChange,
    variant = SWITCH_VARIANTS.primary,
    disabled,
    className,
  }: SwitchFilterProps,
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

  return (
    <div ref={containerRef} className={clsx(styles.container, className)}>
      <Switch
        checked={value}
        variant={variant}
        disabled={disabled}
        onCheckedChange={onChange}
      />
    </div>
  );
});
