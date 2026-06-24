import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks/useStringFilter";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { type PlanFilters } from "../../../entities/plan";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const PLAN = LOCALE_KEYS.planning.plan;

function FullNameFilterItem() {
  const filter = useStringFilter<PlanFilters>("fullName");

  return <SearchFilter {...filter} />;
}

type PlanTableFiltersProps = {
  filters: PlanFilters;
  onApply: (filters: PlanFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function PlanTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: PlanTableFiltersProps) {
  return (
    <FilterDropdown<PlanFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(PLAN.labels.name)}>
          <StringFieldFilterItem<PlanFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(PLAN.labels.username)}>
          <FullNameFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
