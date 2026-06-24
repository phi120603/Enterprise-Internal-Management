import { useState, useCallback } from "react";

type UseDisclosureOptions = {
  defaultOpen?: boolean;
  open?: boolean; // controlled
  onOpenChange?: (open: boolean) => void;
};

export function useDisclosure({
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
}: UseDisclosureOptions = {}) {
  const isControlled = controlledOpen !== undefined;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);

  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = useCallback(
    (value: boolean | ((prev: boolean) => boolean)) => {
      const nextValue =
        typeof value === "function"
          ? (value as (prev: boolean) => boolean)(open)
          : value;

      if (!isControlled) {
        setUncontrolledOpen(nextValue);
      }

      onOpenChange?.(nextValue);
    },
    [isControlled, onOpenChange, open],
  );

  const openFn = useCallback(() => {
    setOpen(true);
  }, [setOpen]);

  const closeFn = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const toggle = useCallback(() => {
    setOpen((prev) => !prev);
  }, [setOpen]);

  return {
    open,
    setOpen,
    openFn,
    closeFn,
    toggle,
  };
}
