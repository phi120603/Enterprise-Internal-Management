import { type LabelHTMLAttributes } from "react";
import { Text, TEXT_SIZES, TEXT_WEIGHTS, type TextTone, TEXT_TONES, type TextSize } from "../../typography/text";
import styles from "./Label.module.css";
import clsx from "clsx";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  children: React.ReactNode;
  required?: boolean;
  tone?: TextTone;
  size?: TextSize;
};

export function Label({
  children,
  required,
  tone,
  size = TEXT_SIZES.sm,
  className,
  ...props
}: LabelProps) {
  return (
    <label {...props} className={clsx(styles.label, className)}>
      <Text as="span" textSize={size} weight={TEXT_WEIGHTS.medium} tone={tone}>
        {children}
        {required && (
          <Text
            as="span"
            textSize={size}
            weight={TEXT_WEIGHTS.medium}
            tone={TEXT_TONES.danger}
            aria-hidden="true"
          >
            {" *"}
          </Text>
        )}
      </Text>
    </label>
  );
}
