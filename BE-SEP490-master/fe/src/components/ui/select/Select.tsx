import React from "react";
import styles from "./Select.module.css";
import clsx from "clsx";
import { type ControlledProps } from "@/types";

export const SELECT_VARIANTS = {
  primary: "variant_primary",
  success: "variant_success",
  danger: "variant_danger",
  ghost: "variant_ghost",
} as const;

export type SelectVariant =
  (typeof SELECT_VARIANTS)[keyof typeof SELECT_VARIANTS];

type Option = {
  label: string;
  value: string;
};

type SelectProps = ControlledProps<string> & {
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  variant?: SelectVariant;
  className?: string;
  id?: string;
  name?: string;
};

export function Select({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  variant = SELECT_VARIANTS.primary,
  className = "",
  id,
  name,
}: SelectProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={clsx(styles.wrapper, className)}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={clsx(styles.select, styles[variant])}
      >
        <option value="" disabled hidden>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
