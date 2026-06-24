import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  FABRIC_DETAIL_SKETCH_SORT_CONFIG,
  type FabricDetailSketchSortField,
} from "@/features/tag/entities/fabric";
import { type Sort } from "@/types";

type FabricDetailSketchSubListSortProps = {
  sorts: Sort<FabricDetailSketchSortField>[];
  onApply: (next: Sort<FabricDetailSketchSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function FabricDetailSketchSubListSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: FabricDetailSketchSubListSortProps) {
  return (
    <SortDropdown<FabricDetailSketchSortField>
      config={FABRIC_DETAIL_SKETCH_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
