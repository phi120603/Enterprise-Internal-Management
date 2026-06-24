import {
  cloneElement,
  isValidElement,
  type ReactNode,
  type ReactElement,
  type MouseEvent,
} from "react";
import clsx from "clsx";
import { useDropdownSubContext } from "./DropdownSubContext";
import styles from "../Dropdown.module.css";

type DropdownSubTriggerProps = {
  children: ReactNode | ((state: { open: boolean }) => ReactNode);
  className?: string;
  asChild?: boolean;
};

type TriggerChildProps = {
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  className?: string;
};

export function DropdownSubTrigger({
  children,
  className,
  asChild,
}: DropdownSubTriggerProps) {
  const { open, toggle } = useDropdownSubContext();

  const resolvedChildren =
    typeof children === "function" ? children({ open }) : children;

  if (asChild && isValidElement(resolvedChildren)) {
    const child = resolvedChildren as ReactElement<TriggerChildProps>;

    return cloneElement(child, {
      onClick: (e: MouseEvent<HTMLElement>) => {
        child.props.onClick?.(e);
        toggle();
      },
      className: clsx(className, child.props.className),
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={open}
      className={clsx(styles.subTrigger, className)}
    >
      {resolvedChildren}
    </button>
  );
}
