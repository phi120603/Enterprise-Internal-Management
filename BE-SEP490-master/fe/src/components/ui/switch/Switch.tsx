import styles from "./Switch.module.css";
import { forwardRef, type InputHTMLAttributes, type ChangeEvent } from "react";
import { Text, TEXT_SIZES } from "../../typography/text";
import clsx from "clsx";

export const SWITCH_VARIANTS = {
  primary: "variant_primary",
  success: "variant_success",
  danger: "variant_danger",
  ghost: "variant_ghost",
} as const;

export type SwitchVariant =
  (typeof SWITCH_VARIANTS)[keyof typeof SWITCH_VARIANTS];

type SwitchProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange"
> & {
  label?: string;
  variant?: SwitchVariant;
  onCheckedChange?: (checked: boolean) => void;
};

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  {
    label,
    variant = SWITCH_VARIANTS.primary,
    className = "",
    onCheckedChange,
    ...props
  },
  ref,
) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onCheckedChange?.(e.target.checked);
  };

  return (
    <label className={clsx(styles.wrapper, className)}>
      <input
        ref={ref}
        type="checkbox"
        className={styles.input}
        onChange={handleChange}
        {...props}
      />
      <span className={clsx(styles.slider, styles[variant])} />
      {label && (
        <Text as="span" textSize={TEXT_SIZES.sm}>
          {label}
        </Text>
      )}
    </label>
  );
});
