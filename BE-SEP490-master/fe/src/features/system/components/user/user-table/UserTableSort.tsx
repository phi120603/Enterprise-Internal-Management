import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import {
  USER_SORT_CONFIG,
  type UserSortField,
} from "@/entities/user";

type UserTableSortProps = {
  sorts: Sort<UserSortField>[];
  onApply: (next: Sort<UserSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
};

export function UserTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
}: UserTableSortProps) {
  return (
    <SortDropdown<UserSortField>
      config={USER_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
