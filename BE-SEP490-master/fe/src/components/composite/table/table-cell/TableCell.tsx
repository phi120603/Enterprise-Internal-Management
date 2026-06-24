import styles from "./TableCell.module.css";
import clsx from "clsx";
import { type TdHTMLAttributes, type ReactNode } from "react";
import { TABLE_CELL_ALIGN, type TableCellAlign } from "../TableRoot";

type TableCellProps = TdHTMLAttributes<HTMLTableCellElement> & {
  children: ReactNode;
  align?: TableCellAlign;
  noPadding?: boolean;
};

export function TableCell({
  children,
  align = TABLE_CELL_ALIGN.left,
  noPadding,
  className,
  style,
  ...rest
}: TableCellProps) {
  return (
    <td
      {...rest}
      className={clsx(
        styles.cell,
        styles[align],
        noPadding && styles.noPadding,
        className,
      )}
      style={{
        ...style,
      }}
    >
      {children}
    </td>
  );
}
