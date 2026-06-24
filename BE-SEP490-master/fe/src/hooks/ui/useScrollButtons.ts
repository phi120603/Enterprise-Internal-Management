import { useCallback, useEffect, useRef, useState } from "react";
import {
  BREAKPOINTS,
  SCROLL_MIN_HEIGHT,
  SCROLL_THRESHOLDS,
} from "@/data/constants/ui/layout";

function getScrollThreshold(): number | null {
  const w = window.innerWidth;
  const keys = (
    Object.keys(SCROLL_THRESHOLDS) as (keyof typeof BREAKPOINTS)[]
  ).sort((a, b) => BREAKPOINTS[b] - BREAKPOINTS[a]);
  for (const key of keys) {
    if (w >= BREAKPOINTS[key]) return SCROLL_THRESHOLDS[key] ?? null;
  }
  // Below the smallest defined breakpoint — use the smallest threshold
  const smallestKey = keys[keys.length - 1];
  return SCROLL_THRESHOLDS[smallestKey] ?? null;
}

function getScrollMinHeight(): number {
  // On short viewports (landscape phone) the content area is too small for the
  // default min-height, so we use a proportional fraction of the viewport instead.
  return Math.min(SCROLL_MIN_HEIGHT, window.innerHeight * 0.4);
}

export function useScrollButtons<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    const threshold = getScrollThreshold();
    if (!el || threshold === null) {
      setShowTop(false);
      setShowBottom(false);
      return;
    }
    const { scrollTop, scrollHeight, clientHeight } = el;
    const scrollableHeight = scrollHeight - clientHeight;
    const hasEnoughHeight = scrollableHeight >= getScrollMinHeight();
    setShowTop(hasEnoughHeight && scrollTop > threshold);
    setShowBottom(hasEnoughHeight && scrollTop < scrollableHeight - threshold);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollToTop = useCallback(() => {
    ref.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const scrollToBottom = useCallback(() => {
    const el = ref.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, []);

  return { ref, showTop, showBottom, scrollToTop, scrollToBottom };
}
