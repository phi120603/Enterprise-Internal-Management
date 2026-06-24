import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  ITEM_VENDOR_SOURCE_SORT_CONFIG,
  type ItemVendorSourceSortField,
} from "@/features/inventory/hooks/item";
import { type Sort } from "@/types";

type ItemVendorSourceSortProps = {
  sorts: Sort<ItemVendorSourceSortField>[];
  onApply: (next: Sort<ItemVendorSourceSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ItemVendorSourceSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ItemVendorSourceSortProps) {
  return (
    <SortDropdown<ItemVendorSourceSortField>
      config={ITEM_VENDOR_SOURCE_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
