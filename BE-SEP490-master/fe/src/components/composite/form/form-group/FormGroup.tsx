import { type HTMLAttributes } from "react";
import styles from "./FormGroup.module.css";
import clsx from "clsx";

/* Direction */
export const FORM_GROUP_DIRECTION = {
  Vertical: "vertical",
  Horizontal: "horizontal",
} as const;

export type FormGroupDirection =
  (typeof FORM_GROUP_DIRECTION)[keyof typeof FORM_GROUP_DIRECTION];

/* Gap */
export const FORM_GROUP_GAP = {
  "2xs": "gap2xs",
  xs: "gapXs",
  sm: "gapSm",
  md: "gapMd",
  lg: "gapLg",
  xl: "gapXl",
  xxl: "gapXxl",
} as const;

export type FormGroupGap = (typeof FORM_GROUP_GAP)[keyof typeof FORM_GROUP_GAP];

type FormGroupProps = HTMLAttributes<HTMLDivElement> & {
  direction?: FormGroupDirection;
  gap?: FormGroupGap;
  fullWidth?: boolean;
};

export const FormGroup = ({
  direction = FORM_GROUP_DIRECTION.Vertical,
  gap = FORM_GROUP_GAP.md,
  fullWidth = false,
  className,
  children,
  ...rest
}: FormGroupProps) => {
  return (
    <div
      className={clsx(
        styles.formGroup,
        styles[direction],
        styles[gap],
        {
          [styles.full]: fullWidth,
        },
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
};
