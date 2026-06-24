import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type OutboundNoteBaseFilters } from "../../../entities/outbound-note";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberFieldFilterItem,
  StringFieldFilterItem,
  SwitchFieldFilterItem,
} from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  APPLICATION_STATUS,
  APPLICATION_STATUS_DOMAIN_TO_UI,
} from "@/features/application/entities/application";
import { ITEM_CATEGORY, ITEM_CATEGORY_UI } from "@/entities/item";

const OBN = LOCALE_KEYS.application.outboundNote;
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
  {
    value: ITEM_CATEGORY.testMaterial,
    label: ITEM_CATEGORY_UI[ITEM_CATEGORY.testMaterial],
  },
  {
    value: ITEM_CATEGORY.testProduct,
    label: ITEM_CATEGORY_UI[ITEM_CATEGORY.testProduct],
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

type OutboundNoteTableFilterProps = {
  filters: OutboundNoteBaseFilters;
  onApply: (filters: OutboundNoteBaseFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function OutboundNoteTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: OutboundNoteTableFilterProps) {
  return (
    <FilterDropdown<OutboundNoteBaseFilters>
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
            OutboundNoteBaseFilters,
            "canReview"
          > field="canReview" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(OBN.labels.title)}>
          <StringFieldFilterItem<
            OutboundNoteBaseFilters,
            "title"
          > field="title" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(OBN.labels.itemCategory)}>
          <EnumFieldFilterItem<
            OutboundNoteBaseFilters,
            "itemCategory",
            (typeof ITEM_CATEGORY_OPTIONS)[number]["value"] | undefined
          >
            field="itemCategory"
            options={ITEM_CATEGORY_OPTIONS}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.creator)}>
          <StringFieldFilterItem<
            OutboundNoteBaseFilters,
            "creatorName"
          > field="creatorName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(OBN.labels.createdAt)}
        >
          <DateFieldFilterItem<
            OutboundNoteBaseFilters,
            "createdAt"
          > field="createdAt" />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow label={translateKey(SHARED_APP.labels.status)}>
          <EnumFieldFilterItem<
            OutboundNoteBaseFilters,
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
            OutboundNoteBaseFilters,
            "approvalStep"
          > field="approvalStep" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
