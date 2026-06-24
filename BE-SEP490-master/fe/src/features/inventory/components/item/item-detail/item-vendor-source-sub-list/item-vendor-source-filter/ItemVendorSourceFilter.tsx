import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type ItemVendorSourceFilters } from "@/features/inventory/hooks/item";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;

type ItemVendorSourceFilterProps = {
  filters: ItemVendorSourceFilters;
  onApply: (filters: ItemVendorSourceFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ItemVendorSourceFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ItemVendorSourceFilterProps) {
  return (
    <FilterDropdown<ItemVendorSourceFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow
          label={translateKey(INV.item.labels.vendorName)}
        >
          <StringFieldFilterItem<
            ItemVendorSourceFilters,
            "vendorName"
          > field="vendorName" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow
          label={translateKey(INV.item.labels.vendorType)}
        >
          <StringFieldFilterItem<
            ItemVendorSourceFilters,
            "vendorType"
          > field="vendorType" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
