import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  RECORD_SORT_CONFIG,
  type RecordSortField,
} from "../../../entities/record";

type RecordTableSortProps = {
  sorts: Sort<RecordSortField>[];
  onApply: (next: Sort<RecordSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function RecordTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: RecordTableSortProps) {
  return (
    <SortDropdown<RecordSortField>
      config={RECORD_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
