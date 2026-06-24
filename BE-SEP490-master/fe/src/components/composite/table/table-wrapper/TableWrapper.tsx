import styles from "./TableWrapper.module.css";
import clsx from "clsx";
import { type HTMLAttributes } from "react";

type TableWrapperProps = HTMLAttributes<HTMLDivElement> & {
  scrollX?: boolean;
  scrollY?: boolean;
  maxHeight?: string | number;
};

export function TableWrapper({
  children,
  scrollX = true,
  scrollY = false,
  maxHeight,
  className,
  style,
  ...rest
}: TableWrapperProps) {
  return (
    <div
      {...rest}
      className={clsx(
        styles.wrapper,
        scrollX && styles.scrollX,
        scrollY && styles.scrollY,
        className,
      )}
      style={{
        ...style,
        ...(maxHeight ? { maxHeight } : {}),
      }}
    >
      {children}
    </div>
  );
}
