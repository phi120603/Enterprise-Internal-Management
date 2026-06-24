import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  VENDOR_ITEM_SOURCE_SORT_CONFIG,
  type VendorItemSourceSortField,
} from "@/features/system/hooks/vendor";
import { type Sort } from "@/types";

type VendorItemSourceSortProps = {
  sorts: Sort<VendorItemSourceSortField>[];
  onApply: (next: Sort<VendorItemSourceSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function VendorItemSourceSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: VendorItemSourceSortProps) {
  return (
    <SortDropdown<VendorItemSourceSortField>
      config={VENDOR_ITEM_SOURCE_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
