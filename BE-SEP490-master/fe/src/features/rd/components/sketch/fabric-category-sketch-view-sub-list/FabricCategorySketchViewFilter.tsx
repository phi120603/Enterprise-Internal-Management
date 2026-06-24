import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type FabricCategorySketchViewFilters } from "@/entities/sketch";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const TAG = LOCALE_KEYS.tag;

type FabricCategorySketchViewFilterProps = {
  filters: FabricCategorySketchViewFilters;
  onApply: (filters: FabricCategorySketchViewFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
  className?: string;
};

export function FabricCategorySketchViewFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
  className,
}: FabricCategorySketchViewFilterProps) {
  return (
    <FilterDropdown<FabricCategorySketchViewFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} className={className} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(TAG.fabric.labels.name)}>
          <StringFieldFilterItem<
            FabricCategorySketchViewFilters,
            "name"
          > field="name" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(TAG.fabric.labels.code)}>
          <StringFieldFilterItem<
            FabricCategorySketchViewFilters,
            "code"
          > field="code" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
