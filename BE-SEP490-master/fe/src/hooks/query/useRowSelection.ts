import { useState, useMemo, useEffect } from "react";

type Id = string | number;

export function useRowSelection<T>(data: T[], getId: (item: T) => Id) {
  const [selectedIds, setSelectedIds] = useState<Set<Id>>(new Set());
  const [excludedIds, setExcludedIds] = useState<Set<Id>>(new Set());
  const [globalSelectAll, setGlobalSelectAll] = useState(false);

  const pageIds = useMemo(() => data.map(getId), [data, getId]);

  const pageIdSet = useMemo(() => new Set(pageIds), [pageIds]);

  // Clean selections when dataset changes
  useEffect(() => {
    setSelectedIds((prev) => {
      const next = new Set<Id>();
      prev.forEach((id) => {
        if (pageIdSet.has(id)) next.add(id);
      });
      return next;
    });

    setExcludedIds((prev) => {
      const next = new Set<Id>();
      prev.forEach((id) => {
        if (pageIdSet.has(id)) next.add(id);
      });
      return next;
    });
  }, [pageIdSet]);

  function isSelected(id: Id) {
    if (globalSelectAll) {
      return !excludedIds.has(id);
    }
    return selectedIds.has(id);
  }

  const allSelected =
    pageIds.length > 0 && pageIds.every((id) => isSelected(id));

  const someSelected = pageIds.some((id) => isSelected(id)) && !allSelected;

  function select(id: Id) {
    if (globalSelectAll) {
      setExcludedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    }
  }

  function unselect(id: Id) {
    if (globalSelectAll) {
      setExcludedIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  function toggle(id: Id) {
    if (isSelected(id)) {
      unselect(id);
    } else {
      select(id);
    }
  }

  function togglePage() {
    const shouldSelect = !allSelected;

    if (globalSelectAll) {
      setExcludedIds((prev) => {
        const next = new Set(prev);

        pageIds.forEach((id) => {
          if (shouldSelect) next.delete(id);
          else next.add(id);
        });

        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);

        pageIds.forEach((id) => {
          if (shouldSelect) next.add(id);
          else next.delete(id);
        });

        return next;
      });
    }
  }

  function selectAllGlobal() {
    setGlobalSelectAll(true);
    setSelectedIds(new Set());
    setExcludedIds(new Set());
  }

  function clearSelection() {
    setGlobalSelectAll(false);
    setSelectedIds(new Set());
    setExcludedIds(new Set());
  }

  return {
    isSelected,
    toggle,
    select,
    unselect,

    togglePage,

    selectAllGlobal,
    clearSelection,

    allSelected,
    someSelected,

    globalSelectAll,

    selectedIds,
    excludedIds,

    selectedArray: Array.from(selectedIds),
    excludedArray: Array.from(excludedIds),
  };
}
