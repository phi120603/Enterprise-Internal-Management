import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DateFilter } from "@/components/composite/filter/date-filter";
import { EnumSelectFilter } from "@/components/composite/filter/enum-select-filter";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  type VendorFilters,
  VENDOR_STATUS,
  VENDOR_STATUS_DOMAIN_TO_UI,
  VENDOR_TYPE,
  VENDOR_TYPE_DOMAIN_TO_UI,
} from "@/entities/vendor";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./VendorTable.module.css";

const BOD = LOCALE_KEYS.bod;

const VENDOR_TYPE_OPTIONS = [
  {
    value: VENDOR_TYPE.subcontractor,
    label: VENDOR_TYPE_DOMAIN_TO_UI[VENDOR_TYPE.subcontractor],
  },
  {
    value: VENDOR_TYPE.supplier,
    label: VENDOR_TYPE_DOMAIN_TO_UI[VENDOR_TYPE.supplier],
  },
] as const;

const VENDOR_STATUS_OPTIONS = [
  {
    value: VENDOR_STATUS.active,
    label: VENDOR_STATUS_DOMAIN_TO_UI[VENDOR_STATUS.active],
  },
  {
    value: VENDOR_STATUS.inactive,
    label: VENDOR_STATUS_DOMAIN_TO_UI[VENDOR_STATUS.inactive],
  },
] as const;

function TypeFilterItem() {
  const { value, set } = useFilterField<VendorFilters, "type">("type");

  return (
    <EnumSelectFilter
      options={VENDOR_TYPE_OPTIONS}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

function StatusFilterItem() {
  const { value, set } = useFilterField<VendorFilters, "status">("status");

  return (
    <EnumSelectFilter
      options={VENDOR_STATUS_OPTIONS}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

function CreatedAtFilterItem() {
  const { value, set } = useFilterField<VendorFilters, "createdAt">(
    "createdAt",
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

type VendorTableFilterProps = {
  filters: VendorFilters;
  onApply: (filters: VendorFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function VendorTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: VendorTableFilterProps) {
  return (
    <FilterDropdown<VendorFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(BOD.vendor.labels.name)}>
          <StringFieldFilterItem<VendorFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(BOD.vendor.labels.type)}>
          <TypeFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(BOD.vendor.labels.status)}>
          <StatusFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(BOD.vendor.labels.createdAt)}
        >
          <CreatedAtFilterItem />
        </FilterDropdown.ItemRowStacked>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
