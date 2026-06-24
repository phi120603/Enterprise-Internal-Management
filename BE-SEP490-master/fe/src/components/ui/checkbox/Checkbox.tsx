import styles from "./Checkbox.module.css";
import { forwardRef, type InputHTMLAttributes } from "react";
import clsx from "clsx";

export const CHECKBOX_VARIANTS = {
  primary: "variant_primary",
  success: "variant_success",
  danger: "variant_danger",
} as const;

export type CheckboxVariant =
  (typeof CHECKBOX_VARIANTS)[keyof typeof CHECKBOX_VARIANTS];

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  variant?: CheckboxVariant;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    { label, variant = CHECKBOX_VARIANTS.primary, className, ...props },
    ref,
  ) {
    return (
      <label className={clsx(styles.wrapper, styles[variant], className)}>
        <input ref={ref} type="checkbox" className={styles.input} {...props} />
        <span className={styles.box} />
        {label && <span className={styles.label}>{label}</span>}
      </label>
    );
  },
);
