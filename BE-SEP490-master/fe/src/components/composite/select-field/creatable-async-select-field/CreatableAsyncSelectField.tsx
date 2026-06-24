import { forwardRef } from "react";
import CreatableAsyncSelect from "react-select/async-creatable";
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
import { type AsyncCreatableProps } from "react-select/async-creatable";
import { type GroupBase } from "react-select";

type CreatableAsyncSelectFieldProps<
  T = string | number,
  IsMulti extends boolean = false,
> = AsyncCreatableProps<
  SelectOption<T>,
  IsMulti,
  GroupBase<SelectOption<T>>
> & {
  variant?: SelectVariant;
  size?: SelectSize;
  message?: string;
  messageVariant?: MessageVariant;
  fullWidth?: boolean;
};

export const CreatableAsyncSelectField = forwardRef(
  function CreatableAsyncSelectField<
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
    }: CreatableAsyncSelectFieldProps<T, IsMulti>,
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
        <CreatableAsyncSelect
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
  },
) as <T = string | number, IsMulti extends boolean = false>(
  props: CreatableAsyncSelectFieldProps<T, IsMulti> & {
    ref?: React.Ref<SelectFieldRef<T, IsMulti>>;
  },
) => React.ReactElement;
