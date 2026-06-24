import { forwardRef } from "react";
import Select, {
  type GroupBase,
  type Props as ReactSelectProps,
  type SelectInstance,
} from "react-select";
import clsx from "clsx";
import {
  Message,
  MESSAGE_VARIANTS,
  type MessageVariant,
} from "../feedback/message/Message";
import styles from "./SelectField.module.css";

export const SELECT_VARIANTS = {
  primary: "variant_primary",
  primaryGradient: "variant_primary_gradient",
  success: "variant_success",
  danger: "variant_danger",
  ghost: "variant_ghost",
} as const;

export type SelectVariant =
  (typeof SELECT_VARIANTS)[keyof typeof SELECT_VARIANTS];

export const SELECT_SIZES = {
  sm: "size_sm",
  md: "size_md",
  lg: "size_lg",
} as const;

export type SelectSize = (typeof SELECT_SIZES)[keyof typeof SELECT_SIZES];

export type SelectOption<T = string | number> = {
  label: string;
  value: T;
};

export type SelectFieldRef<
  T = string | number,
  IsMulti extends boolean = false,
> = SelectInstance<SelectOption<T>, IsMulti, GroupBase<SelectOption<T>>>;

type SelectFieldProps<
  T = string | number,
  IsMulti extends boolean = false,
> = ReactSelectProps<SelectOption<T>, IsMulti> & {
  variant?: SelectVariant;
  size?: SelectSize;
  message?: string;
  messageVariant?: MessageVariant;
  fullWidth?: boolean;
};

export const SelectField = forwardRef(function SelectField<
  T = string | number,
  IsMulti extends boolean = false,
>(
  {
    variant = SELECT_VARIANTS.primaryGradient,
    size = SELECT_SIZES.md,
    message,
    messageVariant = MESSAGE_VARIANTS.helper,
    fullWidth = false,
    className,
    isMulti,
    closeMenuOnSelect,
    menuPortalTarget = typeof document !== "undefined" ? document.body : null,
    menuPosition = "fixed",
    ...props
  }: SelectFieldProps<T, IsMulti>,
  ref: React.Ref<SelectFieldRef<T, IsMulti>>,
) {
  const shouldCloseMenu = closeMenuOnSelect ?? !isMulti;
  const mergedStyles = {
    ...props.styles,
    multiValue: (base: any, state: any) => ({
      ...(props.styles?.multiValue
        ? props.styles.multiValue(base, state)
        : base),
      backgroundColor: "var(--ui-select-tag-bg)",
      borderRadius: "var(--layout-select-multi-radius)",
    }),
    multiValueLabel: (base: any, state: any) => ({
      ...(props.styles?.multiValueLabel
        ? props.styles.multiValueLabel(base, state)
        : base),
      color: "var(--ui-select-tag-text)",
      fontSize: "var(--font-size-xs)",
    }),
    multiValueRemove: (base: any, state: any) => ({
      ...(props.styles?.multiValueRemove
        ? props.styles.multiValueRemove(base, state)
        : base),
      color: "var(--ui-select-tag-text)",
      ":hover": {
        ...(base as any)[":hover"],
        backgroundColor: "var(--ui-select-tag-remove-hover)",
        color: "var(--ui-select-tag-text)",
      },
    }),
    menuPortal: (base: any, state: any) => ({
      ...(props.styles?.menuPortal
        ? props.styles.menuPortal(base, state)
        : base),
      zIndex: "var(--z-modal-dropdown)",
    }),
  };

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
      <Select
        {...props}
        styles={mergedStyles}
        ref={ref}
        isMulti={isMulti}
        closeMenuOnSelect={shouldCloseMenu}
        menuPortalTarget={menuPortalTarget}
        menuPosition={menuPosition}
        className={styles.selectContainer}
        classNamePrefix="select"
      />

      {message && <Message variant={messageVariant}>{message}</Message>}
    </div>
  );
}) as <T = string | number, IsMulti extends boolean = false>(
  props: SelectFieldProps<T, IsMulti> & {
    ref?: React.Ref<SelectFieldRef<T, IsMulti>>;
  },
) => React.ReactElement;
