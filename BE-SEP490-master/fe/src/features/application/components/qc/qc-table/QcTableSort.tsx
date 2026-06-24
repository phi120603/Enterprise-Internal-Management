import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  QC_BASE_SORT_CONFIG,
  type QcBaseSortField,
} from "@/features/application/entities/qc";

type QcTableSortProps = {
  sorts: Sort<QcBaseSortField>[];
  onApply: (next: Sort<QcBaseSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function QcTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: QcTableSortProps) {
  return (
    <SortDropdown<QcBaseSortField>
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
