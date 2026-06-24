import { DROPDOWN_ALIGN } from "@/components/composite/dropdown";
import { FilterDropdown } from "@/components/composite/filter/filter-dropdown";
import { type InvoiceFilters } from "../../../entities/invoice";
import { StringFieldFilterItem } from "@/components/domain/filter-items";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const ACC = LOCALE_KEYS.accounting;

type InvoiceTableFiltersProps = {
  filters: InvoiceFilters;
  onApply: (filters: InvoiceFilters) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function InvoiceTableFilter({
  filters,
  onApply,
  autoApply = false,
  iconOnly = false,
}: InvoiceTableFiltersProps) {
  return (
    <FilterDropdown<InvoiceFilters>
      filters={filters}
      onApply={onApply}
      autoApply={autoApply}
    >
      <FilterDropdown.Trigger iconOnly={iconOnly} />

      <FilterDropdown.Content align={DROPDOWN_ALIGN.end}>
        <FilterDropdown.ItemRow label={translateKey(ACC.invoice.labels.name)}>
          <StringFieldFilterItem<InvoiceFilters, "name"> field="name" />
        </FilterDropdown.ItemRow>
      </FilterDropdown.Content>
    </FilterDropdown>
  );
}
