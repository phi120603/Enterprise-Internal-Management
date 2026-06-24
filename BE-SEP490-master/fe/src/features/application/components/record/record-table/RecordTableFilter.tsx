import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { EnumSelectFilter } from "@/components/composite/filter/enum-select-filter";
import { DateFilter } from "@/components/composite/filter/date-filter";
import {
  type RecordFilters,
  RECORD_TYPE,
  RECORD_TYPE_DOMAIN_TO_UI,
} from "../../../entities/record";
import {
  APPLICATION_STATUS,
  APPLICATION_STATUS_DOMAIN_TO_UI,
} from "../../../entities/application";
import {
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks/useStringFilter";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Input } from "@/components/composite/input";
import styles from "./RecordTable.module.css";

const RECORD = LOCALE_KEYS.application.record;
const SHARED_APP = LOCALE_KEYS.application;

function ApprovalStepFilterItem() {
  const { value, set } = useFilterField<RecordFilters, "approvalStep">(
    "approvalStep",
  );
  return (
    <Input
      type="number"
      min={1}
      value={value ?? ""}
      onChange={(e) => set(e.target.value ? Number(e.target.value) : undefined)}
    />
  );
}

const RECORD_TYPE_OPTIONS = [
  {
    value: RECORD_TYPE.contract,
    label: RECORD_TYPE_DOMAIN_TO_UI[RECORD_TYPE.contract],
  },
  {
    value: RECORD_TYPE.qttu,
    label: RECORD_TYPE_DOMAIN_TO_UI[RECORD_TYPE.qttu],
  },
] as const;

function TypeFilterItem() {
  const { value, set } = useFilterField<RecordFilters, "type">("type");
  return (
    <EnumSelectFilter
      options={RECORD_TYPE_OPTIONS}
      value={value}
      onChange={(v) => set(v)}
    />
  );
}

const RECORD_STATUS_OPTIONS = [
  {
    value: APPLICATION_STATUS.approved,
    label: APPLICATION_STATUS_DOMAIN_TO_UI[APPLICATION_STATUS.approved],
  },
  {
    value: APPLICATION_STATUS.pending,
    label: APPLICATION_STATUS_DOMAIN_TO_UI[APPLICATION_STATUS.pending],
  },
  {
    value: APPLICATION_STATUS.inProgress,
    label: APPLICATION_STATUS_DOMAIN_TO_UI[APPLICATION_STATUS.inProgress],
  },
  {
    value: APPLICATION_STATUS.submitted,
    label: APPLICATION_STATUS_DOMAIN_TO_UI[APPLICATION_STATUS.submitted],
  },
  {
    value: APPLICATION_STATUS.rejected,
    label: APPLICATION_STATUS_DOMAIN_TO_UI[APPLICATION_STATUS.rejected],
  },
  {
    value: APPLICATION_STATUS.cancelled,
    label: APPLICATION_STATUS_DOMAIN_TO_UI[APPLICATION_STATUS.cancelled],
  },
  {
    value: APPLICATION_STATUS.completed,
    label: APPLICATION_STATUS_DOMAIN_TO_UI[APPLICATION_STATUS.completed],
  },
] as const;

function StatusFilterItem() {
  const { value, set } = useFilterField<RecordFilters, "status">("status");
  return (
    <EnumSelectFilter
      options={RECORD_STATUS_OPTIONS}
      value={value}
      onChange={(v) => set(v)}
    />
  );
}

function VendorNameFilterItem() {
  const filter = useStringFilter<RecordFilters>("vendorName");
  return <SearchFilter {...filter} />;
}

function TitleFilterItem() {
  const filter = useStringFilter<RecordFilters>("title");
  return <SearchFilter {...filter} />;
}

function CreatedAtFilterItem() {
  const { value, set } = useFilterField<RecordFilters, "createdAt">(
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

type RecordTableFilterProps = {
  filters: RecordFilters;
  onApply: (filters: RecordFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function RecordTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: RecordTableFilterProps) {
  return (
    <FilterDropdown<RecordFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow
          label={translateKey(SHARED_APP.labels.canReview)}
        >
          <SwitchFieldFilterItem<
            RecordFilters,
            "canReview"
          > field="canReview" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.title)}>
          <TitleFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(RECORD.labels.createdBy)}>
          <StringFieldFilterItem<
            RecordFilters,
            "creatorName"
          > field="creatorName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(RECORD.labels.vendor)}
        >
          <VendorNameFilterItem />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(RECORD.labels.type)}>
          <TypeFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.status)}>
          <StatusFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(RECORD.labels.createdAt)}
        >
          <CreatedAtFilterItem />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow
          label={translateKey(SHARED_APP.labels.approvalStep)}
        >
          <ApprovalStepFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
