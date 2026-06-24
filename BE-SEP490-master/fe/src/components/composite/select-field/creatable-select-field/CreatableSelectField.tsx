import { forwardRef } from "react";
import CreatableSelect from "react-select/creatable";
import clsx from "clsx";
import {
  Message,
  MESSAGE_VARIANTS,
  type MessageVariant,
} from "../../feedback/message/Message";
import {
  SELECT_VARIANTS,
  SELECT_SIZES,
  type SelectVariant,
  type SelectSize,
  type SelectFieldRef,
  type SelectOption,
} from "../SelectField";
import styles from "../SelectField.module.css";
import { type CreatableProps } from "react-select/creatable";
import { type GroupBase } from "react-select";

type CreatableSelectFieldProps<
  T = string | number,
  IsMulti extends boolean = false,
> = CreatableProps<SelectOption<T>, IsMulti, GroupBase<SelectOption<T>>> & {
  variant?: SelectVariant;
  size?: SelectSize;
  message?: string;
  messageVariant?: MessageVariant;
  fullWidth?: boolean;
};

export const CreatableSelectField = forwardRef(function CreatableSelectField<
  T = string | number,
  IsMulti extends boolean = false,
>(
  {
    variant = SELECT_VARIANTS.primary,
    size = SELECT_SIZES.md,
    message,
    messageVariant = MESSAGE_VARIANTS.helper,
    fullWidth = false,
    className,
    menuPortalTarget = typeof document !== "undefined" ? document.body : null,
    menuPosition = "fixed",
    ...props
  }: CreatableSelectFieldProps<T, IsMulti>,
  ref: React.Ref<SelectFieldRef<T, IsMulti>>,
) {
  return (
    <div
      className={clsx(
        styles.selectWrapper,
        styles[variant],
        styles[size],
        { [styles.fullWidth]: fullWidth },
        className,
      )}
    >
      <CreatableSelect
        ref={ref}
        className={styles.selectContainer}
        classNamePrefix="select"
        menuPortalTarget={menuPortalTarget}
        menuPosition={menuPosition}
        {...props}
      />

      {message && <Message variant={messageVariant}>{message}</Message>}
    </div>
  );
}) as <T = string | number, IsMulti extends boolean = false>(
  props: CreatableSelectFieldProps<T, IsMulti> & {
    ref?: React.Ref<SelectFieldRef<T, IsMulti>>;
  },
) => React.ReactElement;
