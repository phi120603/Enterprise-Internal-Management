import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import { TASK_SORT_CONFIG, type TaskSortField } from "../../../entities/task";

type TaskSectionSortProps = {
  sorts: Sort<TaskSortField>[];
  onApply: (next: Sort<TaskSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function TaskSectionSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: TaskSectionSortProps) {
  return (
    <SortDropdown<TaskSortField>
      config={TASK_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
