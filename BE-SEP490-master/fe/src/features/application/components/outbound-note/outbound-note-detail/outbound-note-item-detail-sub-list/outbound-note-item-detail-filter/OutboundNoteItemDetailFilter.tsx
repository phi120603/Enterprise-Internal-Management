import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { SearchFilter } from "@/components/composite/filter/search-filter/SearchFilter";
import { useStringFilter } from "@/components/composite/filter/filter-dropdown/hooks";
import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type OutboundNoteItemFilters } from "../outbound-note-item-detail.types";

const INV = LOCALE_KEYS.inventory;

function CodeFilterItem() {
  const filter = useStringFilter<OutboundNoteItemFilters>("code");
  return <SearchFilter {...filter} />;
}

function NameFilterItem() {
  const filter = useStringFilter<OutboundNoteItemFilters>("name");
  return <SearchFilter {...filter} />;
}

function SkuCodeFilterItem() {
  const filter = useStringFilter<OutboundNoteItemFilters>("skuCode");
  return <SearchFilter {...filter} />;
}

function WarehouseFilterItem() {
  const filter = useStringFilter<OutboundNoteItemFilters>("warehouseName");
  return <SearchFilter {...filter} />;
}

type OutboundNoteItemDetailFilterProps = {
  filters: OutboundNoteItemFilters;
  onApply: (filters: OutboundNoteItemFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function OutboundNoteItemDetailFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: OutboundNoteItemDetailFilterProps) {
  return (
    <FilterDropdown<OutboundNoteItemFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(INV.item.labels.code)}>
          <CodeFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(INV.item.labels.name)}>
          <NameFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow label={translateKey(INV.item.labels.skuCode)}>
          <SkuCodeFilterItem />
        </FilterDropdown.ItemRow>

        <FilterDropdown.ItemRow
          label={translateKey(INV.item.labels.warehouseName)}
        >
          <WarehouseFilterItem />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
