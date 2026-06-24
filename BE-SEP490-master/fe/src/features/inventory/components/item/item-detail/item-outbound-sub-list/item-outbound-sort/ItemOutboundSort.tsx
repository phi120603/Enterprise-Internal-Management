import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  ITEM_OUTBOUND_SORT_CONFIG,
  type ItemOutboundSortField,
} from "@/features/inventory/hooks/item";
import { type Sort } from "@/types";

type ItemOutboundSortProps = {
  sorts: Sort<ItemOutboundSortField>[];
  onApply: (next: Sort<ItemOutboundSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ItemOutboundSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ItemOutboundSortProps) {
  return (
    <SortDropdown<ItemOutboundSortField>
      config={ITEM_OUTBOUND_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
