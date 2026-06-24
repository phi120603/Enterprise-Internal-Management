import {
  cloneElement,
  isValidElement,
  type ReactNode,
  type ReactElement,
  type MouseEvent,
} from "react";
import clsx from "clsx";
import { useAccordionContext } from "./AccordionContext";
import { Button } from "../button";
import { ArrowToggleIcon } from "../../ui/icon/arrow-toggle-icon/ArrowToggleIcon";
import styles from "./Accordion.module.css";

export type AccordionTriggerProps = {
  id: string;
  children: ReactNode | ((state: { open: boolean }) => ReactNode);
  className?: string;
  asChild?: boolean;
};

type TriggerChildProps = {
  onClick?: (e: MouseEvent<any>) => void;
  className?: string;
  "aria-expanded"?: boolean;
  "aria-disabled"?: boolean;
};

export function AccordionTrigger({
  id,
  children,
  className,
  asChild,
}: AccordionTriggerProps) {
  const { openItems, toggleItem, disabled } = useAccordionContext();
  const isOpen = openItems.has(id);

  function handleClick() {
    toggleItem(id);
  }

  const resolvedChildren =
    typeof children === "function" ? children({ open: isOpen }) : children;

  if (asChild && isValidElement(resolvedChildren)) {
    const child = resolvedChildren as ReactElement<TriggerChildProps>;

    return cloneElement(child, {
      onClick: (e: MouseEvent<any>) => {
        if (disabled) {
          e.preventDefault();
          return;
        }

        child.props.onClick?.(e);
        handleClick();
      },
      className: clsx(
        styles.trigger,
        disabled && styles.triggerDisabled,
        className,
        child.props.className,
      ),
      "aria-expanded": isOpen,
      "aria-disabled": disabled,
    });
  }

  return (
    <Button
      type="button"
      onClick={handleClick}
      aria-expanded={isOpen}
      disabled={disabled}
      className={clsx(
        styles.trigger,
        disabled && styles.triggerDisabled,
        className,
      )}
      shadow={false}
    >
      <ArrowToggleIcon open={isOpen} className={styles.arrow} />
      {resolvedChildren}
    </Button>
  );
}
