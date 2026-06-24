import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  DateFieldFilterItem,
  StringFieldFilterItem,
} from "@/components/domain/filter-items";
import { type WarehouseFilters } from "@/entities/warehouse";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;

type WarehouseTableFilterProps = {
  filters: WarehouseFilters;
  onApply: (filters: WarehouseFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function WarehouseTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: WarehouseTableFilterProps) {
  return (
    <FilterDropdown<WarehouseFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(INV.warehouse.labels.name)}>
          <StringFieldFilterItem<WarehouseFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(INV.warehouse.labels.createdAt)}
        >
          <DateFieldFilterItem<
            WarehouseFilters,
            "createdAt"
          > field="createdAt" />
        </FilterDropdown.ItemRowStacked>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
