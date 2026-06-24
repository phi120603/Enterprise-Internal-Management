import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import { PLAN_SORT_CONFIG, type PlanSortField } from "../../../entities/plan";

type PlanTableSortProps = {
  sorts: Sort<PlanSortField>[];
  onApply: (next: Sort<PlanSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function PlanTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: PlanTableSortProps) {
  return (
    <SortDropdown<PlanSortField>
      config={PLAN_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
