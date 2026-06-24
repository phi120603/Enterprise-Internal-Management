import { useCallback, useMemo, useState, type ReactNode } from "react";
import { AccordionContext } from "./AccordionContext";
import styles from "./Accordion.module.css";
import clsx from "clsx";

export type AccordionRootProps = {
  children: ReactNode;
  defaultOpenItems?: string[];
  openItems?: string[];
  onOpenChange?: (openItems: string[]) => void;
  allowMultiple?: boolean;
  disabled?: boolean;
  className?: string;
};

export function AccordionRoot({
  children,
  defaultOpenItems = [],
  openItems,
  onOpenChange,
  allowMultiple = true,
  disabled = false,
  className,
}: AccordionRootProps) {
  const [internalOpenItems, setInternalOpenItems] = useState<Set<string>>(
    new Set(defaultOpenItems),
  );

  const isControlled = openItems !== undefined;
  const currentOpenItems = disabled
    ? new Set<string>()
    : isControlled
      ? new Set(openItems)
      : internalOpenItems;

  const toggleItem = useCallback(
    (id: string) => {
      if (disabled) {
        return;
      }

      const newOpenItems = new Set(currentOpenItems);

      if (newOpenItems.has(id)) {
        newOpenItems.delete(id);
      } else {
        if (!allowMultiple) {
          newOpenItems.clear();
        }
        newOpenItems.add(id);
      }

      if (!isControlled) {
        setInternalOpenItems(newOpenItems);
      }
      onOpenChange?.(Array.from(newOpenItems));
    },
    [currentOpenItems, allowMultiple, isControlled, onOpenChange, disabled],
  );

  const setItemOpen = useCallback(
    (id: string, open: boolean) => {
      if (disabled) {
        return;
      }

      const newOpenItems = new Set(currentOpenItems);

      if (open) {
        if (!allowMultiple) {
          newOpenItems.clear();
        }
        newOpenItems.add(id);
      } else {
        newOpenItems.delete(id);
      }

      if (!isControlled) {
        setInternalOpenItems(newOpenItems);
      }
      onOpenChange?.(Array.from(newOpenItems));
    },
    [currentOpenItems, allowMultiple, isControlled, onOpenChange, disabled],
  );

  const value = useMemo(
    () => ({
      openItems: currentOpenItems,
      toggleItem,
      setItemOpen,
      allowMultiple,
      disabled,
    }),
    [currentOpenItems, toggleItem, setItemOpen, allowMultiple, disabled],
  );

  return (
    <AccordionContext.Provider value={value}>
      <div className={clsx(styles.root, className)}>{children}</div>
    </AccordionContext.Provider>
  );
}
