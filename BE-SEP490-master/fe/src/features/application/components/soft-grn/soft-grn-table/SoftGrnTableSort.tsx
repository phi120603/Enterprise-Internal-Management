import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  SOFT_GRN_SORT_CONFIG,
  type SoftGrnSortField,
} from "@/features/application/entities/soft-grn";

type SoftGrnTableSortProps = {
  sorts: Sort<SoftGrnSortField>[];
  onApply: (next: Sort<SoftGrnSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function SoftGrnTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: SoftGrnTableSortProps) {
  return (
    <SortDropdown<SoftGrnSortField>
      config={SOFT_GRN_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
