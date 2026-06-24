import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { type ItemOutboundFilters } from "@/features/inventory/hooks/item";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const INV = LOCALE_KEYS.inventory;

type ItemOutboundFilterProps = {
  filters: ItemOutboundFilters;
  onApply: (filters: ItemOutboundFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ItemOutboundFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ItemOutboundFilterProps) {
  return (
    <FilterDropdown<ItemOutboundFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow
          label={translateKey(INV.item.labels.outboundNoteTitle)}
        >
          <StringFieldFilterItem<
            ItemOutboundFilters,
            "outboundNoteTitle"
          > field="outboundNoteTitle" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
