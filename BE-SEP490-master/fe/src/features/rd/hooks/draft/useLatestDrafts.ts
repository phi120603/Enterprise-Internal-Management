import { useMemo } from "react";
import { APP_CONFIG } from "@/data/config/app.config";
import { useDraftList } from "./useDraftList";

export function useLatestDrafts() {
  const { response, loading, error } = useDraftList({ query: {} });
  const drafts = response?.draftList ?? [];

  const latest = useMemo(
    () =>
      [...drafts]
        .sort((a, b) => b.createAt.localeCompare(a.createAt))
        .slice(0, APP_CONFIG.home.carouselLatestMax),
    [drafts],
  );

  return { drafts: latest, loading, error };
}
