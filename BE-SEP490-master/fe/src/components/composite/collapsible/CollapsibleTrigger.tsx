import {
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
  type MouseEvent,
} from "react";
import { useCollapsibleContext } from "./CollapsibleContext";
import { Button } from "../button";

type CollapsibleTriggerProps = {
  children: ReactNode | ((state: { open: boolean }) => ReactNode);
  asChild?: boolean;
  className?: string;
};

type TriggerChildProps = {
  onClick?: (e: MouseEvent<any>) => void;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
};

export function CollapsibleTrigger({
  children,
  asChild = false,
  className,
}: CollapsibleTriggerProps) {
  const { open, toggle, contentId } = useCollapsibleContext();

  // ✅ Resolve render prop first
  const resolvedChildren =
    typeof children === "function" ? children({ open }) : children;

  // ✅ Then apply asChild logic
  if (asChild && isValidElement(resolvedChildren)) {
    const child = resolvedChildren as ReactElement<TriggerChildProps>;

    return cloneElement(child, {
      onClick: (e: MouseEvent<any>) => {
        child.props.onClick?.(e);
        toggle();
      },
      "aria-expanded": open,
      "aria-controls": contentId,
    });
  }

  return (
    <Button
      type="button"
      aria-expanded={open}
      aria-controls={contentId}
      onClick={toggle}
      className={className}
    >
      {resolvedChildren}
    </Button>
  );
}
