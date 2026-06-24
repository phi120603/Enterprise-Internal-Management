import { useEffect, useMemo, useState } from "react";
import { Dropdown, type DropdownRootProps } from "../../dropdown";
import { FilterDropdownContext } from "./FilterDropdownContext";
import { type TableFilters } from "@/types";

type FilterDropdownRootProps<TFilters extends TableFilters> =
  DropdownRootProps & {
    filters: TFilters;
    onApply: (filters: TFilters) => void;
    autoApply?: boolean;
    children: React.ReactNode;
  };

export function FilterDropdownRoot<TFilters extends TableFilters>({
  filters,
  onApply,
  autoApply = false,
  children,
  ...dropdownProps
}: FilterDropdownRootProps<TFilters>) {
  const [draft, setDraft] = useState<TFilters>(filters);
  const { onOpenChange, ...restDropdownProps } = dropdownProps;

  useEffect(() => {
    setDraft((prev) => {
      const same = Object.keys(filters).every(
        (key) => prev[key as keyof TFilters] === filters[key as keyof TFilters],
      );

      return same ? prev : filters;
    });
  }, [filters]);

  useEffect(() => {
    if (!autoApply) return;
    onApply(draft);
  }, [draft]);

  function setFilter<K extends keyof TFilters>(key: K, value: TFilters[K]) {
    setDraft((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function reset() {
    setDraft((prev) => {
      const keys = new Set([...Object.keys(prev), ...Object.keys(filters)]);

      return Object.fromEntries(
        [...keys].map((key) => [key, undefined]),
      ) as TFilters;
    });
  }

  function apply() {
    onApply(draft);
  }

  function handleOpenChange(open: boolean) {
    if (!open && !autoApply) {
      setDraft(filters);
    }

    onOpenChange?.(open);
  }

  const activeCount = useMemo(() => {
    return Object.values(filters).filter((value) => {
      if (value === undefined || value === null) return false;
      if (Array.isArray(value)) return value.length > 0;
      if (typeof value === "string") return value.trim() !== "";
      return true;
    }).length;
  }, [filters]);

  return (
    <Dropdown {...restDropdownProps} onOpenChange={handleOpenChange}>
      <FilterDropdownContext.Provider
        value={{
          filters: draft,
          setFilter: setFilter as (key: string, value: unknown) => void,
          reset,
          apply,
          activeCount,
          autoApply,
        }}
      >
        {children}
      </FilterDropdownContext.Provider>
    </Dropdown>
  );
}
