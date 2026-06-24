import { useEffect, useState } from "react";
import { useNavigation } from "react-router-dom";
import { useDelayedVisibility } from "../core";
import { APP_CONFIG } from "@/data/config/app.config";

export function useTopLoadingProgress() {
  const navigation = useNavigation();
  const isLoading = navigation.state !== "idle";

  const {
    startPercent,
    maxBeforeComplete,
    tickIntervalMs,
    incrementMin,
    incrementMax,
    minVisibleMs,
  } = APP_CONFIG.ui.loadingBar;

  const isVisible = useDelayedVisibility(isLoading, {
    showDelayMs: 0,
    minVisibleMs,
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setProgress(0);
      return;
    }

    // start
    setProgress(startPercent);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= maxBeforeComplete) return prev;

        const increment =
          incrementMin + Math.random() * (incrementMax - incrementMin);

        return prev + increment;
      });
    }, tickIntervalMs);

    return () => clearInterval(interval);
  }, [
    isVisible,
    startPercent,
    maxBeforeComplete,
    tickIntervalMs,
    incrementMin,
    incrementMax,
  ]);

  useEffect(() => {
    if (!isLoading && isVisible) {
      setProgress(100);
    }
  }, [isLoading, isVisible]);

  return progress;
}
