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
import styles from "./Dropdown.module.css";

type DropdownItemProps = {
  children: ReactNode;
  onSelect?: () => void;
  className?: string;
  asChild?: boolean;
  closeOnSelect?: boolean;
};

type ItemChildProps = {
  onClick?: (e: MouseEvent<any>) => void;
  className?: string;
};

export function DropdownItem({
  children,
  onSelect,
  className,
  asChild,
  closeOnSelect = true,
}: DropdownItemProps) {
  const { setOpen } = useDropdownContext();

  function handleSelect() {
    onSelect?.();
    if (closeOnSelect) {
      setOpen(false);
    }
  }

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<ItemChildProps>;

    return cloneElement(child, {
      onClick: (e: MouseEvent<any>) => {
        child.props.onClick?.(e);
        handleSelect();
      },
      className: clsx(styles.item, className, child.props.className),
    });
  }

  return (
    <Button
      type="button"
      onClick={handleSelect}
      className={clsx(styles.item, className)}
      shadow={false}
    >
      {children}
    </Button>
  );
}
