import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks/useStringFilter";
import {
  DateFieldFilterItem,
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type ExecutionFilters } from "../../../entities/execution";

const EXECUTION = LOCALE_KEYS.planning.execution;

function AssigneeFilterItem() {
  const filter = useStringFilter<ExecutionFilters>("assignee");

  return <SearchFilter {...filter} />;
}

type ExecutionTableFilterProps = {
  filters: ExecutionFilters;
  onApply: (filters: ExecutionFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ExecutionTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ExecutionTableFilterProps) {
  return (
    <FilterDropdown<ExecutionFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(EXECUTION.labels.name)}>
          <StringFieldFilterItem<ExecutionFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(EXECUTION.labels.createdTime)}
        >
          <DateFieldFilterItem<
            ExecutionFilters,
            "createdTime"
          > field="createdTime" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(EXECUTION.labels.progress)}>
          <SwitchFieldFilterItem<ExecutionFilters, "isCompleted">
            field="isCompleted"
            resetWhenFalse={false}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(EXECUTION.labels.startDate)}
        >
          <DateFieldFilterItem<
            ExecutionFilters,
            "startDate"
          > field="startDate" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRowStacked
          label={translateKey(EXECUTION.labels.dueDate)}
        >
          <DateFieldFilterItem<ExecutionFilters, "dueDate"> field="dueDate" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(EXECUTION.labels.assignee)}>
          <AssigneeFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
