import { useMemo } from "react";
import { APP_CONFIG } from "@/data/config/app.config";
import { useSketchList } from "./useSketchList";

export function useLatestSketches() {
  const { response, loading, error } = useSketchList({ query: {} });
  const sketches = response?.sketchList ?? [];

  const latest = useMemo(
    () =>
      [...sketches]
        .sort((a, b) => b.createAt.localeCompare(a.createAt))
        .slice(0, APP_CONFIG.home.carouselLatestMax),
    [sketches],
  );

  return { sketches: latest, loading, error };
}
