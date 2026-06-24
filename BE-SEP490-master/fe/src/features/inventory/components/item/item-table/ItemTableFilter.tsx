import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type ItemFilters } from "@/entities/item";
import {
  ITEM_CATEGORY,
  ITEM_CATEGORY_UI,
  ITEM_STATUS,
  ITEM_STATUS_UI,
} from "@/entities/item";
import {
  DateFieldFilterItem,
  EnumFieldFilterItem,
  NumberRangeFieldFilterItem,
  StringFieldFilterItem,
} from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;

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

const ITEM_STATUS_OPTIONS = [
  { value: ITEM_STATUS.active, label: ITEM_STATUS_UI[ITEM_STATUS.active] },
  { value: ITEM_STATUS.inactive, label: ITEM_STATUS_UI[ITEM_STATUS.inactive] },
  {
    value: ITEM_STATUS.discontinued,
    label: ITEM_STATUS_UI[ITEM_STATUS.discontinued],
  },
] as const;

type ItemTableFilterProps = {
  filters: ItemFilters;
  onApply: (filters: ItemFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ItemTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ItemTableFilterProps) {
  return (
    <FilterDropdown<ItemFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(INV.item.labels.code)}>
          <StringFieldFilterItem<ItemFilters, "code"> field="code" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(INV.item.labels.name)}>
          <StringFieldFilterItem<ItemFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(INV.item.labels.skuCode)}>
          <StringFieldFilterItem<ItemFilters, "skuCode"> field="skuCode" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(INV.item.labels.warehouseName)}
        >
          <StringFieldFilterItem<
            ItemFilters,
            "warehouseName"
          > field="warehouseName" />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(INV.item.labels.quantity)}
        >
          <NumberRangeFieldFilterItem<ItemFilters, "quantity">
            field="quantity"
            min={0}
            step={1}
          />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRowStacked
          label={translateKey(INV.item.labels.sampleQuantity)}
        >
          <NumberRangeFieldFilterItem<ItemFilters, "sampleQuantity">
            field="sampleQuantity"
            min={0}
            step={1}
          />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRowStacked
          label={translateKey(INV.item.labels.weightedAverage)}
        >
          <NumberRangeFieldFilterItem<ItemFilters, "weightedAverage">
            field="weightedAverage"
            min={0}
            step={1}
          />
        </FilterDropdown.ItemRowStacked>

        <FilterDropdown.ItemRow
          label={translateKey(INV.item.labels.itemCategory)}
        >
          <EnumFieldFilterItem<
            ItemFilters,
            "itemCategory",
            ItemFilters["itemCategory"]
          >
            field="itemCategory"
            options={ITEM_CATEGORY_OPTIONS}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(INV.item.labels.itemStatus)}
        >
          <EnumFieldFilterItem<
            ItemFilters,
            "itemStatus",
            ItemFilters["itemStatus"]
          >
            field="itemStatus"
            options={ITEM_STATUS_OPTIONS}
          />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRowStacked
          label={translateKey(INV.item.labels.lastUpdated)}
        >
          <DateFieldFilterItem<
            ItemFilters,
            "lastUpdated"
          > field="lastUpdated" />
        </FilterDropdown.ItemRowStacked>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
