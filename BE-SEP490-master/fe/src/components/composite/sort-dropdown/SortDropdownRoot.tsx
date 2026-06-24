import { useEffect, useMemo, useState } from "react";
import { Dropdown, type DropdownRootProps } from "../dropdown";
import { SortDropdownContext } from "./SortDropdownContext";
import { type Sort, type SortDirection } from "@/types";
import { type SortConfig } from "@/types";

type SortDropdownRootProps<TSort extends string> = DropdownRootProps & {
  config: SortConfig<TSort>[];
  sorts: Sort<TSort>[];
  onApply: (sorts: Sort<TSort>[]) => void;
  autoApply?: boolean;
  children: React.ReactNode;
};

export function SortDropdownRoot<TSort extends string>({
  config,
  sorts,
  onApply,
  autoApply = false,
  children,
  ...dropdownProps
}: SortDropdownRootProps<TSort>) {
  const [draft, setDraft] = useState<Sort<TSort>[]>(sorts);
  const { onOpenChange, ...restDropdownProps } = dropdownProps;

  useEffect(() => {
    setDraft((prev) => {
      const same =
        prev.length === sorts.length &&
        prev.every(
          (s, i) =>
            s.field === sorts[i].field && s.direction === sorts[i].direction,
        );

      return same ? prev : sorts;
    });
  }, [sorts]);

  useEffect(() => {
    if (!autoApply) return;
    onApply(draft);
  }, [draft]);

  function setSort(field: string, direction: SortDirection | null) {
    setDraft((prev) => {
      const index = prev.findIndex((s) => s.field === field);

      // Remove sort
      if (direction === null) {
        if (index === -1) return prev;
        return prev.filter((s) => s.field !== field);
      }

      // Add new sort
      if (index === -1) {
        return [...prev, { field: field as TSort, direction }];
      }

      const existing = prev[index];

      // No change
      if (existing.direction === direction) {
        return prev;
      }

      // Update direction
      const next = [...prev];
      next[index] = { field: field as TSort, direction };

      return next;
    });
  }

  function setSorts(newSorts: Sort<TSort>[]) {
    setDraft((prev) => {
      if (prev.length !== newSorts.length) return newSorts;

      const same = prev.every(
        (s, i) =>
          s.field === newSorts[i].field &&
          s.direction === newSorts[i].direction,
      );

      return same ? prev : newSorts;
    });
  }

  function reset() {
    setDraft([]);
  }

  function apply() {
    onApply(draft);
  }

  function handleOpenChange(open: boolean) {
    if (!open && !autoApply) {
      setDraft(sorts);
    }

    onOpenChange?.(open);
  }

  const activeCount = useMemo(() => {
    return sorts.length;
  }, [sorts]);

  return (
    <Dropdown {...restDropdownProps} onOpenChange={handleOpenChange}>
      <SortDropdownContext.Provider
        value={{
          config,
          sorts: draft,
          setSort,
          setSorts,
          reset,
          apply,
          activeCount,
          autoApply,
        }}
      >
        {children}
      </SortDropdownContext.Provider>
    </Dropdown>
  );
}
