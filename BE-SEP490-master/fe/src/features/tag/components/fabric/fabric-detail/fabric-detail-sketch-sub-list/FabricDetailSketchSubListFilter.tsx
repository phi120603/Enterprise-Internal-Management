import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import {
  NumberFieldFilterItem,
  StringFieldFilterItem,
} from "@/components/domain/filter-items";
import { type FabricDetailSketchFilters } from "@/features/tag/entities/fabric";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const TAG = LOCALE_KEYS.tag;

type FabricDetailSketchSubListFilterProps = {
  filters: FabricDetailSketchFilters;
  onApply: (filters: FabricDetailSketchFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function FabricDetailSketchSubListFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: FabricDetailSketchSubListFilterProps) {
  return (
    <FilterDropdown<FabricDetailSketchFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow
          label={translateKey(TAG.fabric.labels.sketchName)}
        >
          <StringFieldFilterItem<
            FabricDetailSketchFilters,
            "name"
          > field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(TAG.fabric.labels.sketchUnit)}
        >
          <StringFieldFilterItem<
            FabricDetailSketchFilters,
            "unit"
          > field="unit" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(TAG.fabric.labels.sketchQuantity)}
        >
          <NumberFieldFilterItem<
            FabricDetailSketchFilters,
            "quantity"
          > field="quantity" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(TAG.fabric.labels.sketchNote)}
        >
          <StringFieldFilterItem<
            FabricDetailSketchFilters,
            "note"
          > field="note" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
