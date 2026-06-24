import { SortDropdownTrigger } from "./sort-dropdown-trigger";
import { SortDropdownContent } from "./sort-dropdown-content";
import { SortDropdownRoot } from "./SortDropdownRoot";

type SortDropdownComponent = typeof SortDropdownRoot & {
  Trigger: typeof SortDropdownTrigger;
  Content: typeof SortDropdownContent;
};

const SortDropdown = SortDropdownRoot as SortDropdownComponent;
SortDropdown.Trigger = SortDropdownTrigger;
SortDropdown.Content = SortDropdownContent;

export { SortDropdown };
