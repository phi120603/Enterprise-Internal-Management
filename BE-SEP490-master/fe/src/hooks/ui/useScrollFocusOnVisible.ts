import { useEffect, useRef, type RefObject } from "react";

type UseScrollFocusOnVisibleOptions = {
  behavior?: ScrollBehavior;
  block?: ScrollLogicalPosition;
};

export function useScrollFocusOnVisible<T extends HTMLElement>(
  isVisible: boolean,
  options?: UseScrollFocusOnVisibleOptions,
): RefObject<T | null> {
  const targetRef = useRef<T | null>(null);

  useEffect(() => {
    if (!isVisible || !targetRef.current) return;

    targetRef.current.scrollIntoView({
      behavior: options?.behavior ?? "smooth",
      block: options?.block ?? "start",
    });
    targetRef.current.focus({ preventScroll: true });
  }, [isVisible, options?.behavior, options?.block]);

  return targetRef;
}
