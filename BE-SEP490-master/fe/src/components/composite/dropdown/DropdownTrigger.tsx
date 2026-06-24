import {
  cloneElement,
  isValidElement,
  type ReactNode,
  type ReactElement,
  type MouseEvent,
} from "react";
import clsx from "clsx";
import { useDropdownContext } from "./DropdownContext";
import { Button } from "../button";

export type DropdownTriggerProps = {
  children: ReactNode | ((state: { open: boolean }) => ReactNode);
  className?: string;
  asChild?: boolean;
};

type TriggerChildProps = {
  onClick?: (e: MouseEvent<any>) => void;
  className?: string;
  "aria-expanded"?: boolean;
};

export function DropdownTrigger({
  children,
  className,
  asChild,
}: DropdownTriggerProps) {
  const { open, toggle } = useDropdownContext();

  function handleClick() {
    toggle();
  }

  const resolvedChildren =
    typeof children === "function" ? children({ open }) : children;

  if (asChild && isValidElement(resolvedChildren)) {
    const child = resolvedChildren as ReactElement<TriggerChildProps>;

    return cloneElement(child, {
      onClick: (e: MouseEvent<any>) => {
        child.props.onClick?.(e);
        handleClick();
      },
      className: clsx(className, child.props.className),
      "aria-expanded": open,
    });
  }

  return (
    <Button
      type="button"
      onClick={handleClick}
      aria-expanded={open}
      className={className}
    >
      {resolvedChildren}
    </Button>
  );
}
