import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks/useStringFilter";
import { type FabricFilters } from "../../../entities/fabric";
import { NameFilterItem } from "../../filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const TAG = LOCALE_KEYS.tag;

type FabricTableFiltersProps = {
  filters: FabricFilters;
  onApply: (filters: FabricFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

function CodeFilterItem() {
  const filter = useStringFilter<FabricFilters>("code");
  return <SearchFilter {...filter} />;
}

function MaterialFilterItem() {
  const filter = useStringFilter<FabricFilters>("material");
  return <SearchFilter {...filter} />;
}

export function FabricTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: FabricTableFiltersProps) {
  return (
    <FilterDropdown<FabricFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(TAG.fabric.labels.name)}>
          <NameFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(TAG.fabric.labels.code)}>
          <CodeFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(TAG.fabric.labels.material)}
        >
          <MaterialFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
