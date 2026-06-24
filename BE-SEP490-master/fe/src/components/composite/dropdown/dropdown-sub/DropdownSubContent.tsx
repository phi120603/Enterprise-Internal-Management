import { type ReactNode } from "react";
import clsx from "clsx";
import { useDropdownSubContext } from "./DropdownSubContext";
import styles from "../Dropdown.module.css";

type DropdownSubContentProps = {
  children: ReactNode;
  className?: string;
};

export function DropdownSubContent({
  children,
  className,
}: DropdownSubContentProps) {
  const { open } = useDropdownSubContext();

  if (!open) return null;

  return <div className={clsx(styles.subContent, className)}>{children}</div>;
}
