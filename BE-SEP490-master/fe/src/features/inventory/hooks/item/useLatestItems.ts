import { useMemo } from "react";
import { APP_CONFIG } from "@/data/config/app.config";
import { useItemList } from "./useItemList";

export function useLatestItems() {
  const { response, loading, error } = useItemList({ query: {} });
  const items = response?.page.items ?? [];

  const latest = useMemo(
    () =>
      [...items]
        .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
        .slice(0, APP_CONFIG.home.carouselLatestMax),
    [items],
  );

  return { items: latest, loading, error };
}
