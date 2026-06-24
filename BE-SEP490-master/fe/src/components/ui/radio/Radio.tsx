import { type InputHTMLAttributes, forwardRef } from "react";
import styles from "./Radio.module.css";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../typography/text";

export const RADIO_VARIANTS = {
  primary: "variant_primary",
  success: "variant_success",
  danger: "variant_danger",
} as const;

export type RadioVariant = (typeof RADIO_VARIANTS)[keyof typeof RADIO_VARIANTS];

type RadioProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  variant?: RadioVariant;
};

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, variant = RADIO_VARIANTS.primary, className, ...props },
  ref,
) {
  const variantClass = styles[variant];

  return (
    <label className={`${styles.wrapper} ${className ?? ""}`}>
      <input ref={ref} type="radio" className={styles.input} {...props} />

      <span className={`${styles.custom} ${variantClass}`} />

      {label && (
        <Text as="span" textSize={TEXT_SIZES.sm} weight={TEXT_WEIGHTS.medium}>
          {label}
        </Text>
      )}
    </label>
  );
});
