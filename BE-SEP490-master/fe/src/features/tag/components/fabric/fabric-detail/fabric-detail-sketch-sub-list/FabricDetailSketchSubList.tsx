import { useMemo, useState } from "react";
import { APP_CONFIG } from "@/data/config/app.config";
import { useDetailSubListCardView, useIconButton } from "@/hooks/ui";
import { type Sort, SORT_DIRECTION } from "@/types";
import {
  type FabricCategorySketchUi,
  type FabricDetailSketchFilters,
  type FabricDetailSketchSortField,
} from "@/features/tag/entities/fabric";
import { FabricDetailSketchSubListCard } from "./fabric-detail-sketch-sub-list-card/FabricDetailSketchSubListCard";
import { FabricDetailSketchSubListFilter } from "./FabricDetailSketchSubListFilter";
import { FabricDetailSketchSubListSort } from "./FabricDetailSketchSubListSort";
import { FabricDetailSketchSubListTable } from "./fabric-detail-sketch-sub-list-table/FabricDetailSketchSubListTable";
import styles from "./FabricDetailSketchSubList.module.css";

type FabricDetailSketchSubListProps = {
  sketches: FabricCategorySketchUi[];
  disableViewDetail?: boolean;
  detailNavigationState?: {
    from?: string;
    sketchId?: string;
    proposalId?: string;
  };
};

export function FabricDetailSketchSubList({
  sketches,
  disableViewDetail = false,
  detailNavigationState,
}: FabricDetailSketchSubListProps) {
  const showCardView = useDetailSubListCardView();
  const useAutoApplyFilters = APP_CONFIG.features.useAutoApplyFilters;
  const useAutoApplySorts = APP_CONFIG.features.useAutoApplySorts;
  const showIconButton = useIconButton();

  const [filters, setFilters] = useState<FabricDetailSketchFilters>({});
  const [sorts, setSorts] = useState<Sort<FabricDetailSketchSortField>[]>([]);

  const filtered = useMemo(
    () =>
      sketches.filter((sketch) => {
        const matchesName =
          !filters.name ||
          sketch.name.toLowerCase().includes(filters.name.toLowerCase());
        const matchesUnit =
          !filters.unit ||
          sketch.unit.toLowerCase().includes(filters.unit.toLowerCase());
        const matchesQuantity =
          filters.quantity === undefined ||
          sketch.quantity === filters.quantity;
        const matchesNote =
          !filters.note ||
          sketch.note.toLowerCase().includes(filters.note.toLowerCase());

        return matchesName && matchesUnit && matchesQuantity && matchesNote;
      }),
    [sketches, filters],
  );

  const sorted = useMemo(() => {
    if (sorts.length === 0) return filtered;

    return [...filtered].sort((a, b) => {
      for (const sort of sorts) {
        const aVal = a[sort.field];
        const bVal = b[sort.field];

        if (aVal < bVal) {
          return sort.direction === SORT_DIRECTION.ascending ? -1 : 1;
        }
        if (aVal > bVal) {
          return sort.direction === SORT_DIRECTION.ascending ? 1 : -1;
        }
      }

      return 0;
    });
  }, [filtered, sorts]);

  return (
    <div className={styles.container}>
      <div className={styles.actions}>
        <FabricDetailSketchSubListFilter
          filters={filters}
          onApply={setFilters}
          autoApply={useAutoApplyFilters}
          iconOnly={showIconButton}
        />

        <FabricDetailSketchSubListSort
          sorts={sorts}
          onApply={setSorts}
          autoApply={useAutoApplySorts}
          iconOnly={showIconButton}
        />
      </div>

      {showCardView ? (
        <FabricDetailSketchSubListCard
          data={sorted}
          disableViewDetail={disableViewDetail}
          detailNavigationState={detailNavigationState}
        />
      ) : (
        <FabricDetailSketchSubListTable
          data={sorted}
          disableViewDetail={disableViewDetail}
          detailNavigationState={detailNavigationState}
        />
      )}
    </div>
  );
}
