import { createContext, useContext, type RefObject } from "react";

type DropdownContextType = {
  open: boolean;
  toggle: () => void;
  setOpen: (open: boolean) => void;
  rootRef: RefObject<HTMLDivElement | null>;
  activeSubId: string | null;
  setActiveSubId: (id: string | null) => void;
};

export const DropdownContext = createContext<DropdownContextType | null>(null);

export function useDropdownContext() {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error("Dropdown components must be used within <Dropdown>");
  }
  return context;
}
