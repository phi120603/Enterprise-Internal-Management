import { type ReactNode } from "react";
import { useCollapsibleContext } from "./CollapsibleContext";
import styles from "./Collapsible.module.css";
import clsx from "clsx";

type CollapsibleContentProps = {
  children: ReactNode;
  className?: string;
  unmountOnClose?: boolean;
};

export function CollapsibleContent({
  children,
  className,
  unmountOnClose = false,
}: CollapsibleContentProps) {
  const { open, contentId } = useCollapsibleContext();

  if (unmountOnClose && !open) return null;

  return (
    <div
      id={contentId}
      hidden={!open}
      className={clsx(styles.content, className)}
    >
      {children}
    </div>
  );
}
