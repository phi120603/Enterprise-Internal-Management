import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { DateFilter } from "@/components/composite/filter/date-filter";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks/useFilterField";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type CollectionFilters } from "@/entities/collection";
import styles from "./CollectionTableFilter.module.css";

const RD = LOCALE_KEYS.rd;

type CollectionTableFiltersProps = {
  filters: CollectionFilters;
  onApply: (filters: CollectionFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

function UpdateAtFilterItem() {
  const { value, set } = useFilterField<CollectionFilters, "updateAt">(
    "updateAt",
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

export function CollectionTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: CollectionTableFiltersProps) {
  return (
    <FilterDropdown<CollectionFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(RD.collection.labels.name)}>
          <StringFieldFilterItem<CollectionFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow label={translateKey(RD.collection.labels.code)}>
          <StringFieldFilterItem<CollectionFilters, "code"> field="code" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRow
          label={translateKey(RD.collection.labels.createBy)}
        >
          <StringFieldFilterItem<
            CollectionFilters,
            "createBy"
          > field="createBy" />
        </FilterDropdown.ItemRow>
        <FilterDropdown.ItemRowStacked
          label={translateKey(RD.collection.labels.updateAt)}
        >
          <UpdateAtFilterItem />
        </FilterDropdown.ItemRowStacked>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
