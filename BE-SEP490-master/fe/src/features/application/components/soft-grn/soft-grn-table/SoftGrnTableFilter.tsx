import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberFieldFilterItem,
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { type SoftGrnFilters } from "../../../entities/soft-grn";
import {
  APPLICATION_STATUS,
  APPLICATION_STATUS_DOMAIN_TO_UI,
} from "@/features/application/entities/application";
import { ITEM_CATEGORY, ITEM_CATEGORY_UI } from "@/entities/item";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const SHARED_APP = LOCALE_KEYS.application;

const ITEM_CATEGORY_OPTIONS = [
  {
    value: ITEM_CATEGORY.material,
    label: ITEM_CATEGORY_UI[ITEM_CATEGORY.material],
  },
  {
    value: ITEM_CATEGORY.product,
    label: ITEM_CATEGORY_UI[ITEM_CATEGORY.product],
  },
] as const;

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

type SoftGrnTableFilterProps = {
  filters: SoftGrnFilters;
  onApply: (filters: SoftGrnFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function SoftGrnTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: SoftGrnTableFilterProps) {
  return (
    <FilterDropdown<SoftGrnFilters>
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
            SoftGrnFilters,
            "canReview"
          > field="canReview" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.title)}>
          <StringFieldFilterItem<SoftGrnFilters, "title"> field="title" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(SHARED_APP.softGrn.labels.record)}
        >
          <StringFieldFilterItem<
            SoftGrnFilters,
            "recordTitle"
          > field="recordTitle" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(SHARED_APP.softGrn.labels.itemCategory)}
        >
          <EnumFieldFilterItem<
            SoftGrnFilters,
            "itemCategory",
            (typeof ITEM_CATEGORY_OPTIONS)[number]["value"] | undefined
          >
            field="itemCategory"
            options={ITEM_CATEGORY_OPTIONS}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(SHARED_APP.softGrn.labels.createdAt)}
        >
          <DateFieldFilterItem<SoftGrnFilters, "createdAt"> field="createdAt" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.creator)}>
          <StringFieldFilterItem<
            SoftGrnFilters,
            "creatorName"
          > field="creatorName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.status)}>
          <EnumFieldFilterItem<
            SoftGrnFilters,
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
            SoftGrnFilters,
            "approvalStep"
          > field="approvalStep" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
