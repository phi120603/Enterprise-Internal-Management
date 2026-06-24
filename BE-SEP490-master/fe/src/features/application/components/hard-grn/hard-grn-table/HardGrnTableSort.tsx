import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  HARD_GRN_BASE_SORT_CONFIG,
  type HardGrnBaseSortField,
} from "@/features/application/entities/hard-grn";

type HardGrnTableSortProps = {
  sorts: Sort<HardGrnBaseSortField>[];
  onApply: (next: Sort<HardGrnBaseSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function HardGrnTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: HardGrnTableSortProps) {
  return (
    <SortDropdown<HardGrnBaseSortField>
      config={HARD_GRN_BASE_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
