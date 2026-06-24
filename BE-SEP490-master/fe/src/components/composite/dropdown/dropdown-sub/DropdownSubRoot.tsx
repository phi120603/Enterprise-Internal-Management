import { useId, type ReactNode } from "react";
import { useDropdownContext } from "../DropdownContext";
import { DropdownSubContext } from "./DropdownSubContext";

type DropdownSubProps = {
  children: ReactNode;
};

export function DropdownSubRoot({ children }: DropdownSubProps) {
  const id = useId();
  const { activeSubId, setActiveSubId } = useDropdownContext();

  const open = activeSubId === id;

  function toggle() {
    setActiveSubId(open ? null : id);
  }

  function setOpen(value: boolean) {
    setActiveSubId(value ? id : null);
  }

  return (
    <DropdownSubContext.Provider value={{ open, setOpen, toggle }}>
      {children}
    </DropdownSubContext.Provider>
  );
}
