import { forwardRef, useState, useEffect } from "react";
import { type ChangeEvent, type InputHTMLAttributes } from "react";
import { TEXT_SIZES, type TextSize } from "../../typography/text";
import { CharCounter } from "../../ui/char-counter";
import styles from "./Input.module.css";
import clsx from "clsx";

export const INPUT_HEIGHTS = {
  xs: "height_xs",
  sm: "height_sm",
  base: "height_base",
  md: "height_md",
  lg: "height_lg",
  xl: "height_xl",
} as const;

export type InputHeight = (typeof INPUT_HEIGHTS)[keyof typeof INPUT_HEIGHTS];

export const INPUT_VARIANTS = {
  primary: "variant_primary",
  secondary: "variant_secondary",
} as const;

export type InputVariant = (typeof INPUT_VARIANTS)[keyof typeof INPUT_VARIANTS];

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  textSize?: TextSize;
  inputHeight?: InputHeight;
  variant?: InputVariant;
  error?: boolean;
  fullWidth?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    textSize = TEXT_SIZES.base,
    inputHeight = INPUT_HEIGHTS.base,
    error,
    fullWidth = true,
    type = "text",
    variant = INPUT_VARIANTS.primary,
    readOnly = false,
    maxLength,
    value,
    defaultValue,
    onChange,
    ...props
  },
  ref,
) {
  const showCounter = maxLength !== undefined;

  const [charCount, setCharCount] = useState<number>(() => {
    const initial = value ?? defaultValue;
    return initial !== undefined ? String(initial).length : 0;
  });

  useEffect(() => {
    if (value !== undefined) {
      setCharCount(String(value).length);
    }
  }, [value]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCharCount(e.target.value.length);
    onChange?.(e);
  };

  const inputEl = (
    <input
      ref={ref}
      type={type}
      className={clsx(
        styles.input,
        styles[textSize],
        styles[inputHeight],
        styles[variant],
        readOnly && styles.readOnly,
        {
          [styles.error]: error,
          [styles.fullWidth]: fullWidth,
        },
        className,
      )}
      readOnly={readOnly}
      maxLength={maxLength}
      value={value}
      defaultValue={defaultValue}
      onChange={showCounter ? handleChange : onChange}
      {...props}
    />
  );

  if (!showCounter) return inputEl;

  return (
    <div className={clsx(styles.root, fullWidth && styles.rootFullWidth)}>
      {inputEl}
      <CharCounter
        charCount={charCount}
        maxLength={maxLength}
        className={styles.charCounter}
        dangerClassName={styles.charCounterDanger}
      />
    </div>
  );
});
