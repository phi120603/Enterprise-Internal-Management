import { useRef, useEffect, useState, type ReactNode } from "react";
import { DropdownContext } from "./DropdownContext";
import { useDisclosure, useClickOutside } from "@/hooks/ui";
import styles from "./Dropdown.module.css";
import clsx from "clsx";

export type DropdownRootProps = {
  children: ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
};

export function DropdownRoot({
  children,
  defaultOpen,
  open,
  onOpenChange,
  className,
}: DropdownRootProps) {
  const disclosure = useDisclosure({
    defaultOpen,
    open,
    onOpenChange,
  });

  const [activeSubId, setActiveSubId] = useState<string | null>(null);

  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, disclosure.closeFn);

  useEffect(() => {
    if (!disclosure.open) {
      setActiveSubId(null);
      return;
    }

    function handle(e: KeyboardEvent) {
      if (e.key === "Escape") {
        disclosure.closeFn();
      }
    }

    document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [disclosure]);

  return (
    <DropdownContext.Provider
      value={{ ...disclosure, rootRef: ref, activeSubId, setActiveSubId }}
    >
      <div ref={ref} className={clsx(styles.root, className)}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}
