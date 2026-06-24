import { SortDropdown } from "@/components/composite/sort-dropdown";
import { type Sort } from "@/types";
import {
  OUTBOUND_NOTE_ITEM_SORT_CONFIG,
  type OutboundNoteItemSortField,
} from "../outbound-note-item-detail.types";

type OutboundNoteItemDetailSortProps = {
  sorts: Sort<OutboundNoteItemSortField>[];
  onApply: (next: Sort<OutboundNoteItemSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function OutboundNoteItemDetailSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: OutboundNoteItemDetailSortProps) {
  return (
    <SortDropdown<OutboundNoteItemSortField>
      config={OUTBOUND_NOTE_ITEM_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
