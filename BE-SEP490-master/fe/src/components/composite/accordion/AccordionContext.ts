import { createContext, useContext } from "react";

type AccordionContextType = {
  openItems: Set<string>;
  toggleItem: (id: string) => void;
  setItemOpen: (id: string, open: boolean) => void;
  allowMultiple: boolean;
  disabled: boolean;
};

export const AccordionContext = createContext<AccordionContextType | null>(
  null,
);

export function useAccordionContext() {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("Accordion components must be used within <AccordionRoot>");
  }
  return context;
}
