import { type ReactNode } from "react";
import { useAccordionContext } from "./AccordionContext";
import styles from "./Accordion.module.css";
import clsx from "clsx";

export type AccordionItemProps = {
  children: ReactNode;
  id: string;
  className?: string;
};

export function AccordionItem({ children, id, className }: AccordionItemProps) {
  const { openItems } = useAccordionContext();
  const isOpen = openItems.has(id);

  return (
    <div className={clsx(styles.item, isOpen && styles.open, className)}>
      {children}
    </div>
  );
}
