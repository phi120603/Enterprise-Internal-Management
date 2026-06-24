import { type ComponentProps } from "react";
import { HardGrnForm as HardGrnFormComponent } from "./HardGrnForm";

type HardGrnFormViewProps = ComponentProps<typeof HardGrnFormComponent>;

export function HardGrnForm(props: HardGrnFormViewProps) {
  return <HardGrnFormComponent {...props} />;
}
