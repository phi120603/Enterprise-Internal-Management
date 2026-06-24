import { forwardRef } from "react";
import AsyncSelect, { type AsyncProps } from "react-select/async";
import { type GroupBase } from "react-select";
import clsx from "clsx";
import {
  Message,
  MESSAGE_VARIANTS,
  type MessageVariant,
} from "../../feedback/message/Message";
import styles from "../SelectField.module.css";
import {
  SELECT_VARIANTS,
  SELECT_SIZES,
  type SelectVariant,
  type SelectSize,
  type SelectFieldRef,
  type SelectOption,
} from "../SelectField";

type AsyncSelectFieldProps<
  T = string | number,
  IsMulti extends boolean = false,
> = AsyncProps<SelectOption<T>, IsMulti, GroupBase<SelectOption<T>>> & {
  variant?: SelectVariant;
  size?: SelectSize;
  message?: string;
  messageVariant?: MessageVariant;
  fullWidth?: boolean;
};

export const AsyncSelectField = forwardRef(function AsyncSelectField<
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
  }: AsyncSelectFieldProps<T, IsMulti>,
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
      <AsyncSelect
        ref={ref}
        className={styles.selectContainer}
        classNamePrefix="select"
        cacheOptions
        defaultOptions
        menuPortalTarget={menuPortalTarget}
        menuPosition={menuPosition}
        {...props}
      />

      {message && <Message variant={messageVariant}>{message}</Message>}
    </div>
  );
}) as <T = string | number, IsMulti extends boolean = false>(
  props: AsyncSelectFieldProps<T, IsMulti> & {
    ref?: React.Ref<SelectFieldRef<T, IsMulti>>;
  },
) => React.ReactElement;
