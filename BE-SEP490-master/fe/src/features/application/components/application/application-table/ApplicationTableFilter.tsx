import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks/useFilterField";
import { DateFilter } from "@/components/composite/filter/date-filter";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  APPLICATION_STATUS,
  APPLICATION_STATUS_DOMAIN_TO_UI,
  APPLICATION_TYPE,
  APPLICATION_TYPE_DOMAIN_TO_UI,
  type ApplicationFilters,
} from "../../../entities/application";
import {
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Input } from "@/components/composite/input";
import { EnumSelectFilter } from "@/components/composite/filter/enum-select-filter";
import styles from "./ApplicationTable.module.css";

function ApprovalStepFilterItem() {
  const { value, set } = useFilterField<ApplicationFilters, "approvalStep">(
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

const APPLICATION_TYPE_OPTIONS = [
  {
    value: APPLICATION_TYPE.proposal,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.proposal],
  },
  {
    value: APPLICATION_TYPE.record,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.record],
  },
  {
    value: APPLICATION_TYPE.softGrn,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.softGrn],
  },
  {
    value: APPLICATION_TYPE.qc,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.qc],
  },
  {
    value: APPLICATION_TYPE.replacementOrder,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.replacementOrder],
  },
  {
    value: APPLICATION_TYPE.hardGrn,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.hardGrn],
  },
  {
    value: APPLICATION_TYPE.gifting,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.gifting],
  },
  {
    value: APPLICATION_TYPE.payment,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.payment],
  },
  {
    value: APPLICATION_TYPE.report,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.report],
  },
  {
    value: APPLICATION_TYPE.outboundNote,
    label: APPLICATION_TYPE_DOMAIN_TO_UI[APPLICATION_TYPE.outboundNote],
  },
] as const;

const APPLICATION_STATUS_OPTIONS = [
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

function TypeFilterItem() {
  const { value, set } = useFilterField<ApplicationFilters, "type">("type");

  return (
    <EnumSelectFilter
      options={APPLICATION_TYPE_OPTIONS}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

function StatusFilterItem() {
  const { value, set } = useFilterField<ApplicationFilters, "status">("status");

  return (
    <EnumSelectFilter
      options={APPLICATION_STATUS_OPTIONS}
      value={value}
      onChange={(next) => set(next)}
    />
  );
}

function CreatedAtFilterItem() {
  const { value, set } = useFilterField<ApplicationFilters, "createdAt">(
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

const APP = LOCALE_KEYS.application;

type ApplicationTableFiltersProps = {
  filters: ApplicationFilters;
  onApply: (filters: ApplicationFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ApplicationTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ApplicationTableFiltersProps) {
  return (
    <FilterDropdown<ApplicationFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(APP.labels.canReview)}>
          <SwitchFieldFilterItem<
            ApplicationFilters,
            "canReview"
          > field="canReview" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(APP.labels.title)}>
          <StringFieldFilterItem<ApplicationFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(APP.labels.creator)}>
          <StringFieldFilterItem<
            ApplicationFilters,
            "creatorName"
          > field="creatorName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(APP.labels.type)}>
          <TypeFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(APP.labels.status)}>
          <StatusFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(APP.labels.createdAt)}
        >
          <CreatedAtFilterItem />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(APP.labels.approvalStep)}>
          <ApprovalStepFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
