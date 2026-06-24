import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  type DepartmentFilters,
  DEPARTMENT_STATUS,
  DEPARTMENT_STATUS_DOMAIN_TO_UI,
} from "@/entities/department";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { EnumSelectFilter } from "@/components/composite/filter/enum-select-filter";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const SYSTEM = LOCALE_KEYS.system;

const DEPARTMENT_STATUS_OPTIONS = [
  {
    value: DEPARTMENT_STATUS.active,
    label: DEPARTMENT_STATUS_DOMAIN_TO_UI[DEPARTMENT_STATUS.active],
  },
  {
    value: DEPARTMENT_STATUS.closed,
    label: DEPARTMENT_STATUS_DOMAIN_TO_UI[DEPARTMENT_STATUS.closed],
  },
] as const;

function StatusFilterItem() {
  const { value, set } = useFilterField<DepartmentFilters, "status">("status");
  return (
    <EnumSelectFilter
      options={DEPARTMENT_STATUS_OPTIONS}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

type DepartmentTableFiltersProps = {
  filters: DepartmentFilters;
  onApply: (filters: DepartmentFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function DepartmentTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: DepartmentTableFiltersProps) {
  return (
    <FilterDropdown<DepartmentFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow
          label={translateKey(SYSTEM.department.labels.name)}
        >
          <StringFieldFilterItem<DepartmentFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(SYSTEM.department.labels.status)}
        >
          <StatusFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
