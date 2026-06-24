import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DateFilter } from "@/components/composite/filter/date-filter";
import { Input } from "@/components/composite/input";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { type ProjectFilters } from "../../../entities/project";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./ProjectTable.module.css";

const PROJECT = LOCALE_KEYS.planning.project;

function CreatedTimeFilterItem() {
  const { value, set } = useFilterField<ProjectFilters, "createdTime">(
    "createdTime",
  );

  return (
    <DateFilter value={value} onChange={set}>
      <div className={styles.dateFilter}>
        <DateFilter.Select />
        <DateFilter.Picker />
      </div>
    </DateFilter>
  );
}

function PlanCountFilterItem() {
  const { value, set } = useFilterField<ProjectFilters, "planCount">(
    "planCount",
  );

  return (
    <Input
      type="number"
      min={0}
      value={value ?? ""}
      onChange={(event) =>
        set(event.target.value ? Number(event.target.value) : undefined)
      }
    />
  );
}

type ProjectTableFilterProps = {
  filters: ProjectFilters;
  onApply: (filters: ProjectFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ProjectTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ProjectTableFilterProps) {
  return (
    <FilterDropdown<ProjectFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(PROJECT.labels.name)}>
          <StringFieldFilterItem<ProjectFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(PROJECT.labels.createdTime)}
        >
          <CreatedTimeFilterItem />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(PROJECT.labels.planCount)}>
          <PlanCountFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
