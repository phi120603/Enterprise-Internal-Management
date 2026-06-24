import { useRef, type ReactNode } from "react";
import clsx from "clsx";
import { Text, TEXT_SIZES, TEXT_TONES } from "../../../typography/text";
import { Label } from "../../../ui/label";
import { Message, MESSAGE_VARIANTS } from "../../feedback/message/Message";
import {
  SelectField,
  type SelectOption,
  type SelectVariant,
  type SelectSize,
  type SelectFieldRef,
  SELECT_VARIANTS,
  SELECT_SIZES,
} from "../../select-field/SelectField";
import { CreatableSelectField } from "../../select-field/creatable-select-field/CreatableSelectField";
import { AsyncSelectField } from "../../select-field/async-select-field/AsyncSelectField";
import { CreatableAsyncSelectField } from "../../select-field/creatable-async-select-field/CreatableAsyncSelectField";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import styles from "./SelectFormField.module.css";

// Define type object for the select variants
export const SELECT_WRAPPER_TYPES = {
  default: "default",
  creatable: "creatable",
  async: "async",
  creatableAsync: "creatableAsync",
} as const;

export type SelectWrapperType =
  (typeof SELECT_WRAPPER_TYPES)[keyof typeof SELECT_WRAPPER_TYPES];

export const SELECT_FORM_FIELD_LABEL_LAYOUTS = {
  above: "above",
  left: "left",
} as const;

export type SelectFormFieldLabelLayout =
  (typeof SELECT_FORM_FIELD_LABEL_LAYOUTS)[keyof typeof SELECT_FORM_FIELD_LABEL_LAYOUTS];

export type SelectFormFieldProps<
  T = string | number,
  IsMulti extends boolean = false,
> = {
  id: string;
  label?: string;
  labelLayout?: SelectFormFieldLabelLayout;
  labelClassName?: string;
  message?: string;
  error?: string;
  subText?: string;
  required?: boolean;
  fullWidth?: boolean;
  span?: 1 | 2;
  variant?: SelectVariant;
  size?: SelectSize;
  type?: SelectWrapperType;
  options?: SelectOption<T>[];
  isMulti?: IsMulti;
  closeMenuOnSelect?: boolean;
  value?: IsMulti extends true ? SelectOption<T>[] : SelectOption<T> | null;
  onChange?: (value: any) => void;
  noOptionsMessage?: () => ReactNode;
  selectProps?: Record<string, any>;
  reserveHelperSpace?: boolean;
};

export function SelectFormField<
  T = string | number,
  IsMulti extends boolean = false,
>({
  id,
  label,
  labelLayout = SELECT_FORM_FIELD_LABEL_LAYOUTS.above,
  labelClassName,
  message,
  error,
  required,
  fullWidth = false,
  span = 1,
  variant = SELECT_VARIANTS.primaryGradient,
  size = SELECT_SIZES.md,
  type = SELECT_WRAPPER_TYPES.default,
  options,
  isMulti,
  closeMenuOnSelect,
  value,
  onChange,
  noOptionsMessage = () => translateKey(LOCALE_KEYS.common.noOptions),
  selectProps = {},
  subText,
  reserveHelperSpace = false,
}: SelectFormFieldProps<T, IsMulti>) {
  const hasError = !!error;
  const selectRef = useRef<SelectFieldRef<T, IsMulti>>(null);

  function handleLabelClick() {
    selectRef.current?.focus();
  }

  const SelectComponent = (() => {
    switch (type) {
      case SELECT_WRAPPER_TYPES.creatable:
        return CreatableSelectField;
      case SELECT_WRAPPER_TYPES.async:
        return AsyncSelectField;
      case SELECT_WRAPPER_TYPES.creatableAsync:
        return CreatableAsyncSelectField;
      case SELECT_WRAPPER_TYPES.default:
        return SelectField;
    }
  })();

  return (
    <div
      className={clsx(
        styles.wrapper,
        span === 2 && styles.span2,
        labelLayout === SELECT_FORM_FIELD_LABEL_LAYOUTS.left &&
          styles.labelLeft,
      )}
    >
      {label && (
        <Label
          htmlFor={id}
          required={required}
          size={TEXT_SIZES.sm}
          onClick={handleLabelClick}
          className={labelClassName}
        >
          {label}
        </Label>
      )}

      <div className={styles.fieldColumn}>
        <SelectComponent
          id={id}
          inputId={id}
          options={options}
          variant={variant}
          size={size}
          fullWidth={fullWidth}
          isMulti={isMulti}
          closeMenuOnSelect={closeMenuOnSelect}
          value={value}
          onChange={onChange}
          noOptionsMessage={noOptionsMessage}
          {...selectProps}
          className={clsx(
            selectProps.className,
            hasError && styles.errorSelect,
          )}
          ref={selectRef}
        />

        {subText && !error && !message && (
          <Text textSize={TEXT_SIZES.sm} tone={TEXT_TONES.muted}>
            {subText}
          </Text>
        )}

        {reserveHelperSpace && !subText && !error && !message && (
          <div className={styles.helperSpacer} aria-hidden="true" />
        )}

        {(message || error) && (
          <Message
            id={`${id}-message`}
            variant={
              hasError ? MESSAGE_VARIANTS.error : MESSAGE_VARIANTS.helper
            }
          >
            <Text textSize={TEXT_SIZES.sm}>{error ?? message}</Text>
          </Message>
        )}
      </div>
    </div>
  );
}
