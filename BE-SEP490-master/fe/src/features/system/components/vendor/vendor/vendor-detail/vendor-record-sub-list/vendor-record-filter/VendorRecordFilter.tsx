import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type VendorRecordFilters } from "@/features/system/hooks/vendor";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const BOD = LOCALE_KEYS.bod;

function RecordTitleFilterItem() {
  const filter = useStringFilter<VendorRecordFilters>("recordTitle");
  return <SearchFilter {...filter} />;
}

type VendorRecordFilterProps = {
  filters: VendorRecordFilters;
  onApply: (filters: VendorRecordFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function VendorRecordFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: VendorRecordFilterProps) {
  return (
    <FilterDropdown<VendorRecordFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow
          label={translateKey(BOD.vendor.labels.recordTitle)}
        >
          <RecordTitleFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
