import { DropdownRoot } from "./DropdownRoot";
import { DropdownTrigger } from "./DropdownTrigger";
import { DropdownContent } from "./DropdownContent";
import { DropdownItem } from "./DropdownItem";

type DropdownComponent = typeof DropdownRoot & {
  Trigger: typeof DropdownTrigger;
  Content: typeof DropdownContent;
  Item: typeof DropdownItem;
};
const Dropdown = DropdownRoot as DropdownComponent;

Dropdown.Trigger = DropdownTrigger;
Dropdown.Content = DropdownContent;
Dropdown.Item = DropdownItem;

export { Dropdown };
export { type DropdownRootProps } from "./DropdownRoot";
export {
  type DropdownContentProps,
  DROPDOWN_ALIGN,
  type DropdownAlign,
} from "./DropdownContent";
export { type DropdownTriggerProps } from "./DropdownTrigger";
export { DropdownDemo } from "./DropdownDemo";
export * from "./dropdown-sub";
