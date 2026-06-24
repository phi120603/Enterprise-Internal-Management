import { useEffect, useRef, useState } from "react";

type Options = {
  showDelayMs?: number;
  minVisibleMs?: number;
};

export function useDelayedVisibility(
  shouldBeVisible: boolean,
  { showDelayMs = 0, minVisibleMs = 0 }: Options = {},
) {
  const [isVisible, setIsVisible] = useState(false);

  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visibleSinceRef = useRef<number | null>(null);

  const shouldBeVisibleRef = useRef(shouldBeVisible);

  useEffect(() => {
    shouldBeVisibleRef.current = shouldBeVisible;
  }, [shouldBeVisible]);

  const clearShow = () => {
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
  };

  const clearHide = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (shouldBeVisible) {
      clearHide();

      if (isVisible || showTimerRef.current) return;

      if (showDelayMs <= 0) {
        visibleSinceRef.current = Date.now();
        setIsVisible(true);
        return;
      }

      showTimerRef.current = setTimeout(() => {
        if (!shouldBeVisibleRef.current) return;

        visibleSinceRef.current = Date.now();
        setIsVisible(true);
        showTimerRef.current = null;
      }, showDelayMs);

      return;
    }

    // hide
    clearShow();

    if (!isVisible) return;

    const visibleSince = visibleSinceRef.current ?? Date.now();
    const elapsed = Date.now() - visibleSince;
    const remaining = Math.max(0, minVisibleMs - elapsed);

    if (remaining <= 0) {
      setIsVisible(false);
      visibleSinceRef.current = null;
      return;
    }

    clearHide();

    hideTimerRef.current = setTimeout(() => {
      setIsVisible(false);
      visibleSinceRef.current = null;
      hideTimerRef.current = null;
    }, remaining);
  }, [shouldBeVisible, isVisible, showDelayMs, minVisibleMs]);

  useEffect(() => {
    return () => {
      clearShow();
      clearHide();
    };
  }, []);

  return isVisible;
}
