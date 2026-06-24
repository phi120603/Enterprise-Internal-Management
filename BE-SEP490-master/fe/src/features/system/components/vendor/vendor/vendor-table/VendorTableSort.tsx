import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  VENDOR_SORT_CONFIG,
  type VendorSortField,
} from "@/entities/vendor";

type VendorTableSortProps = {
  sorts: Sort<VendorSortField>[];
  onApply: (next: Sort<VendorSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function VendorTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: VendorTableSortProps) {
  return (
    <SortDropdown<VendorSortField>
      config={VENDOR_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
