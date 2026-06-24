import { useRef, useState, useEffect, useCallback } from "react";

type UseToolbarRowBreakResult = {
  containerRef: React.RefObject<HTMLDivElement | null>;
  setItemRef: (i: number) => (el: HTMLDivElement | null) => void;
  isFirstOnRow: (i: number) => boolean;
};

export function useToolbarRowBreak(enabled: boolean): UseToolbarRowBreakResult {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const [firstOnRowSet, setFirstOnRowSet] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (!enabled) {
      setFirstOnRowSet(new Set());
      return;
    }
    const container = containerRef.current;
    if (!container) return;

    const check = () => {
      const containerLeft = container.getBoundingClientRect().left;
      const pl = parseFloat(getComputedStyle(container).paddingLeft) || 0;
      const next = new Set<number>();
      itemRefs.current.forEach((el, i) => {
        const elLeft = el.getBoundingClientRect().left - containerLeft;
        if (elLeft <= pl + 2) next.add(i);
      });
      setFirstOnRowSet(new Set(next));
    };

    const ro = new ResizeObserver(check);
    ro.observe(container);
    check();
    return () => ro.disconnect();
  }, [enabled]);

  const setItemRef = useCallback(
    (i: number) => (el: HTMLDivElement | null) => {
      if (el) itemRefs.current.set(i, el);
      else itemRefs.current.delete(i);
    },
    [],
  );

  const isFirstOnRow = useCallback(
    (i: number) => firstOnRowSet.has(i),
    [firstOnRowSet],
  );

  return { containerRef, setItemRef, isFirstOnRow };
}
