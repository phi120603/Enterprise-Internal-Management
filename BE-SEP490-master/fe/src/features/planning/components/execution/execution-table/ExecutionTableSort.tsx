import { SortDropdown } from "@/components/composite/sort-dropdown";
import { type Sort } from "@/types";
import {
  EXECUTION_SORT_CONFIG,
  type ExecutionSortField,
} from "../../../entities/execution";

type ExecutionTableSortProps = {
  sorts: Sort<ExecutionSortField>[];
  onApply: (next: Sort<ExecutionSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ExecutionTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ExecutionTableSortProps) {
  return (
    <SortDropdown<ExecutionSortField>
      config={EXECUTION_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
