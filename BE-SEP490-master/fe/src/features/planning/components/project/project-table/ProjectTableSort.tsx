import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  PROJECT_SORT_CONFIG,
  type ProjectSortField,
} from "../../../entities/project";

type ProjectTableSortProps = {
  sorts: Sort<ProjectSortField>[];
  onApply: (next: Sort<ProjectSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ProjectTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ProjectTableSortProps) {
  return (
    <SortDropdown<ProjectSortField>
      config={PROJECT_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
