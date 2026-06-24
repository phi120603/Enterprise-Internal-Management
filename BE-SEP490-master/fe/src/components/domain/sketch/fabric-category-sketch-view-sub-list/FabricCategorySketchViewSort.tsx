import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  FABRIC_CATEGORY_SKETCH_VIEW_SORT_CONFIG,
  type FabricCategorySketchViewSortField,
} from "@/entities/sketch";

type FabricCategorySketchViewSortProps = {
  sorts: Sort<FabricCategorySketchViewSortField>[];
  onApply: (next: Sort<FabricCategorySketchViewSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
  className?: string;
};

export function FabricCategorySketchViewSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
  className,
}: FabricCategorySketchViewSortProps) {
  return (
    <SortDropdown<FabricCategorySketchViewSortField>
      config={FABRIC_CATEGORY_SKETCH_VIEW_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
      className={className}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
