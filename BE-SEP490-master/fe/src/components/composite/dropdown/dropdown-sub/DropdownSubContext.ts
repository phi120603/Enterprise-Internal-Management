import { createContext, useContext } from "react";

type DropdownSubContextType = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

export const DropdownSubContext =
  createContext<DropdownSubContextType | null>(null);

export function useDropdownSubContext() {
  const context = useContext(DropdownSubContext);
  if (!context) {
    throw new Error(
      "DropdownSub components must be used within <Dropdown.Sub>",
    );
  }
  return context;
}
