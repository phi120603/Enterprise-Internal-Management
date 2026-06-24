import { CollapsibleTrigger } from "./CollapsibleTrigger";
import { CollapsibleContent } from "./CollapsibleContent";
import { CollapsibleRoot } from "./CollapsibleRoot";

type CollapsibleComponent = typeof CollapsibleRoot & {
  Trigger: typeof CollapsibleTrigger;
  Content: typeof CollapsibleContent;
};

const Collapsible = CollapsibleRoot as CollapsibleComponent;
Collapsible.Trigger = CollapsibleTrigger;
Collapsible.Content = CollapsibleContent;

export { Collapsible };
export { CollapsibleDemo } from "./CollapsibleDemo";
