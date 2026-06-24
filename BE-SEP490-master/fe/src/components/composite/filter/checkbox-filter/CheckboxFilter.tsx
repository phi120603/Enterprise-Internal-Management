import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
} from "react";
import { type FilterComponentProps } from "../FilterComponentProps";
import {
  Checkbox,
  type CheckboxVariant,
  CHECKBOX_VARIANTS,
} from "../../../ui/checkbox";
import { type ComponentHandle } from "@/types";
import clsx from "clsx";
import { useFilterItemRowContext } from "../FilterItemRowContext";

type CheckboxFilterProps = FilterComponentProps<boolean> & {
  label?: string;
  variant?: CheckboxVariant;
  className?: string;
};

export const CheckboxFilter = forwardRef<ComponentHandle, CheckboxFilterProps>(
  function CheckboxFilter(
    {
      value,
      onChange,
      label,
      variant = CHECKBOX_VARIANTS.primary,
      disabled,
      className,
    },
    ref,
  ) {
    const inputRef = useRef<HTMLInputElement>(null);
    const context = useFilterItemRowContext();

    const handle: ComponentHandle = {
      focus: () => inputRef.current?.focus(),
      click: () => inputRef.current?.click(),
    };

    useImperativeHandle(ref, () => handle);

    useEffect(() => {
      context?.register(handle);
    }, [context]);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
      onChange(e.target.checked);
    }

    return (
      <Checkbox
        ref={inputRef}
        checked={value}
        label={label}
        variant={variant}
        disabled={disabled}
        onChange={handleChange}
        className={clsx(className)}
      />
    );
  },
);
