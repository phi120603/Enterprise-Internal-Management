import { SortDropdown } from "@/components/composite/sort-dropdown";
import { type Sort } from "@/types";
import {
  COLLECTION_SORT_CONFIG,
  type CollectionSortField,
} from "@/entities/collection";

type CollectionTableSortProps = {
  sorts: Sort<CollectionSortField>[];
  onApply: (next: Sort<CollectionSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function CollectionTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: CollectionTableSortProps) {
  return (
    <SortDropdown<CollectionSortField>
      config={COLLECTION_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
