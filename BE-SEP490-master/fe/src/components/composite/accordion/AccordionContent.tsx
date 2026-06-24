import { useAccordionContext } from "./AccordionContext";
import styles from "./Accordion.module.css";
import clsx from "clsx";

export type AccordionContentProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

export function AccordionContent({
  id,
  children,
  className,
}: AccordionContentProps) {
  const { openItems } = useAccordionContext();
  const isOpen = openItems.has(id);

  return (
    <div
      className={clsx(styles.content, className)}
      hidden={!isOpen}
      aria-hidden={!isOpen}
    >
      {children}
    </div>
  );
}
