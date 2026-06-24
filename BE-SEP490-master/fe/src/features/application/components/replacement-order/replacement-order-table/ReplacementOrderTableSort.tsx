import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  QC_BASE_SORT_CONFIG,
  type ReplacementOrderBaseSortField,
} from "@/features/application/entities/replacement-order";

type ReplacementOrderTableSortProps = {
  sorts: Sort<ReplacementOrderBaseSortField>[];
  onApply: (next: Sort<ReplacementOrderBaseSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ReplacementOrderTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ReplacementOrderTableSortProps) {
  return (
    <SortDropdown<ReplacementOrderBaseSortField>
      config={QC_BASE_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
