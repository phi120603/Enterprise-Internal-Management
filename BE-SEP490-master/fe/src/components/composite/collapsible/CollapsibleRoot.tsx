import { useId, type ReactNode } from "react";
import { CollapsibleContext } from "./CollapsibleContext";
import { useDisclosure } from "@/hooks/ui";
import styles from "./Collapsible.module.css";
import clsx from "clsx";

type CollapsibleRootProps = {
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

export function CollapsibleRoot({
  children,
  defaultOpen,
  open,
  onOpenChange,
  className,
}: CollapsibleRootProps) {
  const disclosure = useDisclosure({
    defaultOpen,
    open,
    onOpenChange,
  });

  const contentId = useId();

  return (
    <CollapsibleContext.Provider value={{ ...disclosure, contentId }}>
      <div className={clsx(styles.root, className)}>{children}</div>
    </CollapsibleContext.Provider>
  );
}
