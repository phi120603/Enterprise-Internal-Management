import { type Sort } from "@/types";
import { DRAFT_SORT_CONFIG, type DraftSortField } from "@/entities/draft";
import { SortDropdown } from "@/components/composite/sort-dropdown";

type DraftTableSortProps = {
  sorts: Sort<DraftSortField>[];
  onApply: (next: Sort<DraftSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function DraftTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: DraftTableSortProps) {
  return (
    <SortDropdown<DraftSortField>
      config={DRAFT_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
