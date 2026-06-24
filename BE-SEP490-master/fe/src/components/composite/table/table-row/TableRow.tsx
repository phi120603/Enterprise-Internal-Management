import styles from "./TableRow.module.css";
import clsx from "clsx";
import { type HTMLAttributes } from "react";

type TableRowProps = HTMLAttributes<HTMLTableRowElement> & {
  hoverable?: boolean;
  selected?: boolean;
};

export function TableRow({
  children,
  hoverable = true,
  selected = false,
  className,
  ...rest
}: TableRowProps) {
  return (
    <tr
      {...rest}
      className={clsx(
        styles.row,
        hoverable && styles.hoverable,
        selected && styles.selected,
        className,
      )}
    >
      {children}
    </tr>
  );
}
