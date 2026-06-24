import { createContext, useContext } from "react";

export type CollapsibleContextValue = {
  open: boolean;
  setOpen: (value: boolean) => void;
  toggle: () => void;
  contentId: string;
};

export const CollapsibleContext = createContext<CollapsibleContextValue | null>(
  null,
);

export function useCollapsibleContext() {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("Collapsible components must be used inside <Collapsible>");
  }
  return context;
}
