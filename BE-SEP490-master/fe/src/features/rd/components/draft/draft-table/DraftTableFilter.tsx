import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DRAFT_UI_STATUS, type DraftFilters } from "@/entities/draft";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberFieldFilterItem,
  StringFieldFilterItem,
} from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const RD = LOCALE_KEYS.rd;

const DRAFT_STATUS_OPTIONS = [
  { value: DRAFT_UI_STATUS.editing, label: DRAFT_UI_STATUS.editing },
  { value: DRAFT_UI_STATUS.submitted, label: DRAFT_UI_STATUS.submitted },
  { value: DRAFT_UI_STATUS.rejected, label: DRAFT_UI_STATUS.rejected },
  {
    value: DRAFT_UI_STATUS.rejectedByHod,
    label: DRAFT_UI_STATUS.rejectedByHod,
  },
  { value: DRAFT_UI_STATUS.approved, label: DRAFT_UI_STATUS.approved },
] as const;

type DraftTableFiltersProps = {
  filters: DraftFilters;
  onApply: (filters: DraftFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function DraftTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: DraftTableFiltersProps) {
  return (
    <FilterDropdown<DraftFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(RD.draft.labels.name)}>
          <StringFieldFilterItem<DraftFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(RD.draft.labels.version)}>
          <NumberFieldFilterItem<DraftFilters, "version"> field="version" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(RD.draft.labels.status)}>
          <EnumFieldFilterItem<DraftFilters, "status", DraftFilters["status"]>
            field="status"
            options={DRAFT_STATUS_OPTIONS}
          />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(RD.draft.labels.createBy)}>
          <StringFieldFilterItem<DraftFilters, "createBy"> field="createBy" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRowStacked
          label={translateKey(RD.draft.labels.updateAt)}
        >
          <DateFieldFilterItem<DraftFilters, "updateAt"> field="updateAt" />
        </FilterDropdown.ItemRowStacked>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
