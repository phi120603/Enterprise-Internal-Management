import { useEffect, useRef, useState, useCallback } from "react";

type UseCarouselOptions = {
  length: number;
  visibleCount: number;
  autoPlay?: boolean;
  intervalMs?: number;
};

export function useCarousel({
  length,
  visibleCount,
  autoPlay = false,
  intervalMs = 3000,
}: UseCarouselOptions) {
  const getDefaultIndex = () => visibleCount + (visibleCount > 1 ? 1 : 0);

  function setToDefaultIndex() {
    setIndex(getDefaultIndex());
  }

  const [index, setIndex] = useState(getDefaultIndex());
  const [transition, setTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const timerRef = useRef<number | null>(null);

  // Auto play effect
  useEffect(() => {
    if (!autoPlay || isPaused) return;

    timerRef.current = window.setInterval(() => {
      setIndex((prev) => prev + 1);
    }, intervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [autoPlay, isPaused, intervalMs, length, visibleCount]);

  // Looping logic: when index goes out of bounds, reset it to the opposite end without transition
  const handleTransitionEnd = useCallback(() => {
    // forward overflow
    if (index >= length + visibleCount) {
      setTransition(false);
      setIndex(visibleCount);
    }

    // backward overflow
    else if (index < visibleCount) {
      setTransition(false);
      setIndex(length + visibleCount - 1);
    }
  }, [index, length, visibleCount]);

  // Re-enable transition after index reset
  useEffect(() => {
    if (!transition) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setTransition(true));
      });
    }
  }, [transition]);

  // Reset to default index when visibleCount changes (e.g. on window resize)
  useEffect(() => {
    setToDefaultIndex();
  }, [visibleCount]);

  // Safe next/prev handlers that also pause autoplay
  const next = () => {
    setIsPaused(true);
    setIndex((i) => Math.min(i + 1, length + visibleCount));
  };

  const prev = () => {
    setIsPaused(true);
    setIndex((i) => Math.max(i - 1, 0));
  };

  return {
    index,
    transition,
    next,
    prev,
    setIndex,
    setIsPaused,
    handleTransitionEnd,
  };
}
