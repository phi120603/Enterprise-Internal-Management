import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type UncFilters } from "../../../entities/unc";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const ACC = LOCALE_KEYS.accounting;

type UncTableFiltersProps = {
  filters: UncFilters;
  onApply: (filters: UncFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function UncTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: UncTableFiltersProps) {
  return (
    <FilterDropdown<UncFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(ACC.unc.labels.name)}>
          <StringFieldFilterItem<UncFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
