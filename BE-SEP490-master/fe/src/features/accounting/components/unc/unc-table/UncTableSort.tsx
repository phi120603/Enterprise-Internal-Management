import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  UNC_SORT_CONFIG,
  type UncSortField,
} from "@/features/accounting/entities/unc";

type UncTableSortProps = {
  sorts: Sort<UncSortField>[];
  onApply: (next: Sort<UncSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function UncTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: UncTableSortProps) {
  return (
    <SortDropdown<UncSortField>
      config={UNC_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
