import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  VENDOR_RECORD_SORT_CONFIG,
  type VendorRecordSortField,
} from "@/features/system/hooks/vendor";
import { type Sort } from "@/types";

type VendorRecordSortProps = {
  sorts: Sort<VendorRecordSortField>[];
  onApply: (next: Sort<VendorRecordSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function VendorRecordSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: VendorRecordSortProps) {
  return (
    <SortDropdown<VendorRecordSortField>
      config={VENDOR_RECORD_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
