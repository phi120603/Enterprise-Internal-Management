import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberFieldFilterItem,
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { type HardGrnBaseFilters } from "../../../entities/hard-grn";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  APPLICATION_STATUS,
  APPLICATION_STATUS_DOMAIN_TO_UI,
} from "@/features/application/entities/application";

const HARD_GRN = LOCALE_KEYS.application.hardGrn;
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

type HardGrnTableFilterProps = {
  filters: HardGrnBaseFilters;
  onApply: (filters: HardGrnBaseFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function HardGrnTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: HardGrnTableFilterProps) {
  return (
    <FilterDropdown<HardGrnBaseFilters>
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
            HardGrnBaseFilters,
            "canReview"
          > field="canReview" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(HARD_GRN.labels.title)}>
          <StringFieldFilterItem<HardGrnBaseFilters, "title"> field="title" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.creator)}>
          <StringFieldFilterItem<
            HardGrnBaseFilters,
            "creatorName"
          > field="creatorName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(HARD_GRN.labels.createdAt)}
        >
          <DateFieldFilterItem<
            HardGrnBaseFilters,
            "createdAt"
          > field="createdAt" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.status)}>
          <EnumFieldFilterItem<
            HardGrnBaseFilters,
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
            HardGrnBaseFilters,
            "approvalStep"
          > field="approvalStep" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
