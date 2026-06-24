import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  OUTBOUND_NOTE_BASE_SORT_CONFIG,
  type OutboundNoteBaseSortField,
} from "@/features/application/entities/outbound-note";

type OutboundNoteTableSortProps = {
  sorts: Sort<OutboundNoteBaseSortField>[];
  onApply: (next: Sort<OutboundNoteBaseSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function OutboundNoteTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: OutboundNoteTableSortProps) {
  return (
    <SortDropdown<OutboundNoteBaseSortField>
      config={OUTBOUND_NOTE_BASE_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
