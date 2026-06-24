import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberFieldFilterItem,
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { type ReplacementOrderBaseFilters } from "../../../entities/replacement-order";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  APPLICATION_STATUS,
  APPLICATION_STATUS_DOMAIN_TO_UI,
} from "@/features/application/entities/application";

const QC = LOCALE_KEYS.application.replacementOrder;
const SHARED_APP = LOCALE_KEYS.application;

const STATUS_OPTIONS = [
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

type ReplacementOrderTableFilterProps = {
  filters: ReplacementOrderBaseFilters;
  onApply: (filters: ReplacementOrderBaseFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ReplacementOrderTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ReplacementOrderTableFilterProps) {
  return (
    <FilterDropdown<ReplacementOrderBaseFilters>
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
            ReplacementOrderBaseFilters,
            "canReview"
          > field="canReview" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(QC.labels.title)}>
          <StringFieldFilterItem<
            ReplacementOrderBaseFilters,
            "title"
          > field="title" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.creator)}>
          <StringFieldFilterItem<
            ReplacementOrderBaseFilters,
            "creatorName"
          > field="creatorName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(QC.labels.createdAt)}
        >
          <DateFieldFilterItem<
            ReplacementOrderBaseFilters,
            "createdAt"
          > field="createdAt" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.status)}>
          <EnumFieldFilterItem<
            ReplacementOrderBaseFilters,
            "status",
            (typeof STATUS_OPTIONS)[number]["value"] | undefined
          >
            field="status"
            options={STATUS_OPTIONS}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(SHARED_APP.labels.approvalStep)}
        >
          <NumberFieldFilterItem<
            ReplacementOrderBaseFilters,
            "approvalStep"
          > field="approvalStep" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
