import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  PROPOSAL_SORT_CONFIG,
  type ProposalSortField,
} from "@/features/application/entities/proposal";

type ProposalTableSortProps = {
  sorts: Sort<ProposalSortField>[];
  onApply: (next: Sort<ProposalSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ProposalTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ProposalTableSortProps) {
  return (
    <SortDropdown<ProposalSortField>
      config={PROPOSAL_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
