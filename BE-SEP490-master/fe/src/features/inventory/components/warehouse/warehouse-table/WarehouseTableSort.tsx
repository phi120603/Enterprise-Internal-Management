import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  WAREHOUSE_SORT_CONFIG,
  type WarehouseSortField,
} from "@/entities/warehouse";

type WarehouseTableSortProps = {
  sorts: Sort<WarehouseSortField>[];
  onApply: (next: Sort<WarehouseSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function WarehouseTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: WarehouseTableSortProps) {
  return (
    <SortDropdown<WarehouseSortField>
      config={WAREHOUSE_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
