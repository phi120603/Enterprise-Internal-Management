import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import { ITEM_SORT_CONFIG, type ItemSortField } from "@/entities/item";

type ItemTableSortProps = {
  sorts: Sort<ItemSortField>[];
  onApply: (next: Sort<ItemSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ItemTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ItemTableSortProps) {
  return (
    <SortDropdown<ItemSortField>
      config={ITEM_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
