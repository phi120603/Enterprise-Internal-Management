import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { useFilterField } from "@/components/composite/filter/filter-dropdown/hooks";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { EnumSelectFilter } from "@/components/composite/filter/enum-select-filter";
import { DateFilter } from "@/components/composite/filter/date-filter";
import { type ProposalFilters } from "../../../entities/proposal";
import { PROPOSAL_TYPE } from "../../../entities/proposal/proposal.model";
import {
  APPLICATION_STATUS,
  APPLICATION_UI_STATUS,
} from "../../../entities/application";
import {
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { Input } from "@/components/composite/input";
import styles from "./ProposalTable.module.css";

const APP = LOCALE_KEYS.application.proposal;
const SHARED_APP = LOCALE_KEYS.application;

function ApprovalStepFilterItem() {
  const { value, set } = useFilterField<ProposalFilters, "approvalStep">(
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

const PROPOSAL_TYPE_OPTIONS = [
  { value: PROPOSAL_TYPE.draft, label: translateKey(APP.labels.typeDraft) },
  { value: PROPOSAL_TYPE.sketch, label: translateKey(APP.labels.typeSketch) },
] as const;

function TypeFilterItem() {
  const { value, set } = useFilterField<ProposalFilters, "type">("type");
  return (
    <EnumSelectFilter
      options={PROPOSAL_TYPE_OPTIONS}
      value={value}
      onChange={(v) => set(v)}
    />
  );
}

const PROPOSAL_STATUS_OPTIONS = [
  { value: APPLICATION_STATUS.approved, label: APPLICATION_UI_STATUS.approved },
  { value: APPLICATION_STATUS.pending, label: APPLICATION_UI_STATUS.pending },
  {
    value: APPLICATION_STATUS.inProgress,
    label: APPLICATION_UI_STATUS.inProgress,
  },
  {
    value: APPLICATION_STATUS.submitted,
    label: APPLICATION_UI_STATUS.submitted,
  },
  { value: APPLICATION_STATUS.rejected, label: APPLICATION_UI_STATUS.rejected },
  {
    value: APPLICATION_STATUS.cancelled,
    label: APPLICATION_UI_STATUS.cancelled,
  },
  {
    value: APPLICATION_STATUS.completed,
    label: APPLICATION_UI_STATUS.completed,
  },
] as const;

function StatusFilterItem() {
  const { value, set } = useFilterField<ProposalFilters, "status">("status");
  return (
    <EnumSelectFilter
      options={PROPOSAL_STATUS_OPTIONS}
      value={value}
      onChange={(v) => set(v)}
    />
  );
}

function CreatedAtFilterItem() {
  const { value, set } = useFilterField<ProposalFilters, "createdAt">(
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

type ProposalTableFiltersProps = {
  filters: ProposalFilters;
  onApply: (filters: ProposalFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ProposalTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ProposalTableFiltersProps) {
  return (
    <FilterDropdown<ProposalFilters>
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
            ProposalFilters,
            "canReview"
          > field="canReview" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(APP.labels.title)}>
          <StringFieldFilterItem<ProposalFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(APP.labels.creator)}>
          <StringFieldFilterItem<
            ProposalFilters,
            "creatorName"
          > field="creatorName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(SHARED_APP.labels.approvalStep)}
        >
          <ApprovalStepFilterItem />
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
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
