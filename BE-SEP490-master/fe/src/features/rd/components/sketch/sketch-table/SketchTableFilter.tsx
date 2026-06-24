import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { SKETCH_UI_STATUS, type SketchFilters } from "@/entities/sketch";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberFieldFilterItem,
  StringFieldFilterItem,
} from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const RD = LOCALE_KEYS.rd;

const SKETCH_STATUS_OPTIONS = [
  { value: SKETCH_UI_STATUS.approved, label: SKETCH_UI_STATUS.approved },
  { value: SKETCH_UI_STATUS.submitted, label: SKETCH_UI_STATUS.submitted },
  {
    value: SKETCH_UI_STATUS.rejectedByHod,
    label: SKETCH_UI_STATUS.rejectedByHod,
  },
  { value: SKETCH_UI_STATUS.rejected, label: SKETCH_UI_STATUS.rejected },
] as const;

type SketchTableFiltersProps = {
  filters: SketchFilters;
  onApply: (filters: SketchFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
  className?: string;
};

export function SketchTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
  className,
}: SketchTableFiltersProps) {
  return (
    <FilterDropdown<SketchFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} className={className} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(RD.sketch.labels.name)}>
          <StringFieldFilterItem<SketchFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(RD.sketch.labels.type)}>
          <StringFieldFilterItem<SketchFilters, "type"> field="type" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(RD.sketch.labels.status)}>
          <EnumFieldFilterItem<SketchFilters, "status", SketchFilters["status"]>
            field="status"
            options={SKETCH_STATUS_OPTIONS}
          />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow
          label={translateKey(RD.sketch.labels.versionNo)}
        >
          <NumberFieldFilterItem<
            SketchFilters,
            "versionNo"
          > field="versionNo" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(RD.sketch.labels.createBy)}>
          <StringFieldFilterItem<SketchFilters, "createBy"> field="createBy" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRowStacked
          label={translateKey(RD.sketch.labels.updatedAt)}
        >
          <DateFieldFilterItem<SketchFilters, "updateAt"> field="updateAt" />
        </FilterDropdown.ItemRowStacked>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
