import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  APPLICATION_SORT_CONFIG,
  type ApplicationSortField,
} from "@/features/application/entities/application";

type ApplicationTableSortProps = {
  sorts: Sort<ApplicationSortField>[];
  onApply: (next: Sort<ApplicationSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function ApplicationTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: ApplicationTableSortProps) {
  return (
    <SortDropdown<ApplicationSortField>
      config={APPLICATION_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
