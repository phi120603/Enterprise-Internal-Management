import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  INVOICE_SORT_CONFIG,
  type InvoiceSortField,
} from "@/features/accounting/entities/invoice";

type InvoiceTableSortProps = {
  sorts: Sort<InvoiceSortField>[];
  onApply: (next: Sort<InvoiceSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function InvoiceTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: InvoiceTableSortProps) {
  return (
    <SortDropdown<InvoiceSortField>
      config={INVOICE_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
