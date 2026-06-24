import { DropdownSubRoot } from "./DropdownSubRoot";
import { DropdownSubTrigger } from "./DropdownSubTrigger";
import { DropdownSubContent } from "./DropdownSubContent";

type DropdownSubComponent = typeof DropdownSubRoot & {
  Trigger: typeof DropdownSubTrigger;
  Content: typeof DropdownSubContent;
};
const DropdownSub = DropdownSubRoot as DropdownSubComponent;

DropdownSub.Trigger = DropdownSubTrigger;
DropdownSub.Content = DropdownSubContent;

export { DropdownSub };
