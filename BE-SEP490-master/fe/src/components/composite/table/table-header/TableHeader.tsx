import styles from "./TableHeader.module.css";
import clsx from "clsx";
import { type HTMLAttributes } from "react";

type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement> & {
  sticky?: boolean;
};

export function TableHeader({
  children,
  sticky,
  className,
  ...rest
}: TableHeaderProps) {
  return (
    <thead {...rest} className={clsx(className, sticky && styles.sticky)}>
      {children}
    </thead>
  );
}
