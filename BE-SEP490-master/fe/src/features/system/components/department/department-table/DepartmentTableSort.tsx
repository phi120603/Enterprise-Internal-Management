import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  DEPARTMENT_SORT_CONFIG,
  type DepartmentSortField,
} from "@/entities/department";

type DepartmentTableSortProps = {
  sorts: Sort<DepartmentSortField>[];
  onApply: (next: Sort<DepartmentSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function DepartmentTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: DepartmentTableSortProps) {
  return (
    <SortDropdown<DepartmentSortField>
      config={DEPARTMENT_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
