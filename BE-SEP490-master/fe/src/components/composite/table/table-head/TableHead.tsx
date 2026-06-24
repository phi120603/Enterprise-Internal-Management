import styles from "./TableHead.module.css";
import clsx from "clsx";
import { type ThHTMLAttributes } from "react";
import { TABLE_CELL_ALIGN, type TableCellAlign } from "../TableRoot";

type TableHeadProps = ThHTMLAttributes<HTMLTableCellElement> & {
  align?: TableCellAlign;
};

export function TableHead({
  children,
  align = TABLE_CELL_ALIGN.left,
  className,
  style,
  ...rest
}: TableHeadProps) {
  return (
    <th
      {...rest}
      className={clsx(styles.head, styles[align], className)}
      style={style}
    >
      {children}
    </th>
  );
}
