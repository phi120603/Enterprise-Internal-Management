import { FilterDropdownTrigger } from "./filter-dropdown-trigger";
import { FilterDropdownContent } from "./filter-dropdown-content";
import { FilterItemRow, FilterItemRowStacked } from "./filter-item-row";
import { FilterDropdownActions } from "./filter-dropdown-actions";
import { FilterDropdownRoot } from "./FilterDropdownRoot";

type FilterDropdownComponent = typeof FilterDropdownRoot & {
  Trigger: typeof FilterDropdownTrigger;
  Content: typeof FilterDropdownContent;
  ItemRow: typeof FilterItemRow;
  ItemRowStacked: typeof FilterItemRowStacked;
  Actions: typeof FilterDropdownActions;
};

const FilterDropdown = FilterDropdownRoot as FilterDropdownComponent;
FilterDropdown.Trigger = FilterDropdownTrigger;
FilterDropdown.Content = FilterDropdownContent;
FilterDropdown.ItemRow = FilterItemRow;
FilterDropdown.ItemRowStacked = FilterItemRowStacked;
FilterDropdown.Actions = FilterDropdownActions;

export { FilterDropdown };
export * from "./hooks";
