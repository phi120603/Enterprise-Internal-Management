import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type VendorItemSourceFilters } from "@/features/system/hooks/vendor";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const BOD = LOCALE_KEYS.bod;

function ItemCodeFilterItem() {
  const filter = useStringFilter<VendorItemSourceFilters>("itemCode");
  return <SearchFilter {...filter} />;
}

function ItemNameFilterItem() {
  const filter = useStringFilter<VendorItemSourceFilters>("itemName");
  return <SearchFilter {...filter} />;
}

type VendorItemSourceFilterProps = {
  filters: VendorItemSourceFilters;
  onApply: (filters: VendorItemSourceFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function VendorItemSourceFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: VendorItemSourceFilterProps) {
  return (
    <FilterDropdown<VendorItemSourceFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow
          label={translateKey(BOD.vendor.labels.itemCode)}
        >
          <ItemCodeFilterItem />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow
          label={translateKey(BOD.vendor.labels.itemName)}
        >
          <ItemNameFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
