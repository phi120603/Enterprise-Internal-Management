import { type InputHTMLAttributes, type ChangeEvent, useCallback } from "react";
import clsx from "clsx";
import styles from "./FormField.module.css";

import {
  Input,
  INPUT_HEIGHTS,
  INPUT_VARIANTS,
  type InputHeight,
  type InputVariant,
} from "../../input";
import { Label } from "../../../ui/label";
import { Message, MESSAGE_VARIANTS } from "../../feedback/message/Message";
import { type TextSize, TEXT_SIZES, Text } from "../../../typography/text";
import { APP_CONFIG } from "@/data/config/app.config";

export const INPUT_FORMATS = {
  percentage: "percentage",
  money: "money",
} as const;

export type InputFormat = (typeof INPUT_FORMATS)[keyof typeof INPUT_FORMATS];

const FORMAT_SUFFIX: Record<InputFormat, string> = {
  [INPUT_FORMATS.percentage]: "%",
  [INPUT_FORMATS.money]: "đ",
};

/** Format a raw numeric string with `.` thousand separators (Vietnamese style). */
function formatMoneyDisplay(raw: string): string {
  const cleaned = raw.replace(/[^\d-]/g, "");
  if (!cleaned) return "";
  const isNegative = cleaned.startsWith("-");
  const digits = isNegative ? cleaned.slice(1) : cleaned;
  const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return isNegative ? `-${formatted}` : formatted;
}

/** Strip `.` separators so the underlying value stays as a raw number. */
function stripMoneyFormat(display: string): string {
  return display.replace(/\./g, "");
}

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  message?: string;
  error?: string;
  fullWidth?: boolean;
  textSize?: TextSize;
  inputHeight?: InputHeight;
  inputVariant?: InputVariant;
  required?: boolean;
  span?: 1 | 2;
  inputComponent?: React.ElementType;
  format?: InputFormat;
};

export function FormField({
  id,
  label,
  message,
  error,
  fullWidth,
  textSize = TEXT_SIZES.base,
  inputHeight = INPUT_HEIGHTS.base,
  required,
  span = 1,
  inputComponent: InputComponent = Input,
  inputVariant = INPUT_VARIANTS.primary,
  format,
  value,
  onChange,
  ...inputProps
}: FormFieldProps) {
  const hasError = !!error;
  const isMoney = format === INPUT_FORMATS.money;
  const isDateInput = inputProps.type === "date";
  const suffix = format ? FORMAT_SUFFIX[format] : undefined;

  const forcedDateLocaleProps =
    isDateInput && APP_CONFIG.ui.date.forceVietnameseLocale
      ? ({ lang: APP_CONFIG.ui.date.localeTag } as const)
      : undefined;

  const displayValue =
    isMoney && value !== undefined && value !== ""
      ? formatMoneyDisplay(String(value))
      : value;

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (!onChange) return;
      if (isMoney) {
        const raw = stripMoneyFormat(e.target.value);
        const syntheticEvent = {
          ...e,
          target: { ...e.target, value: raw },
        } as ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
      } else {
        onChange(e);
      }
    },
    [onChange, isMoney],
  );

  const inputEl = (
    <InputComponent
      id={id}
      required={required}
      textSize={textSize}
      inputHeight={inputHeight}
      variant={inputVariant}
      error={hasError}
      fullWidth={suffix ? true : fullWidth}
      aria-invalid={hasError}
      aria-required={required}
      aria-describedby={message || error ? `${id}-message` : undefined}
      {...inputProps}
      {...forcedDateLocaleProps}
      {...(format ? { type: "text", inputMode: "numeric" as const } : {})}
      value={displayValue}
      onChange={handleChange}
      className={clsx(inputProps.className, suffix && styles.inputWithSuffix)}
    />
  );

  return (
    <div className={clsx(styles.wrapper, span === 2 && styles.span2)}>
      {label && (
        <Label htmlFor={id} required={required} size={textSize}>
          {label}
        </Label>
      )}

      {suffix ? (
        <div
          className={clsx(
            styles.suffixWrapper,
            fullWidth && styles.suffixWrapperFull,
          )}
        >
          {inputEl}
          <span className={clsx(styles.suffix, styles[textSize])}>
            {suffix}
          </span>
        </div>
      ) : (
        inputEl
      )}

      {(message || error) && (
        <Message
          id={`${id}-message`}
          variant={hasError ? MESSAGE_VARIANTS.error : MESSAGE_VARIANTS.helper}
        >
          <Text textSize={textSize}>{error ?? message}</Text>
        </Message>
      )}
    </div>
  );
}
