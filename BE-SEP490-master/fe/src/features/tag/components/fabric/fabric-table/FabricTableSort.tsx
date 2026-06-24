import { SortDropdown } from "@/components/composite/sort-dropdown";
import { type Sort } from "@/types";
import {
  FABRIC_SORT_CONFIG,
  type FabricSortField,
} from "../../../entities/fabric";

type FabricTableSortProps = {
  sorts: Sort<FabricSortField>[];
  onApply: (next: Sort<FabricSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function FabricTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: FabricTableSortProps) {
  return (
    <SortDropdown<FabricSortField>
      config={FABRIC_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
