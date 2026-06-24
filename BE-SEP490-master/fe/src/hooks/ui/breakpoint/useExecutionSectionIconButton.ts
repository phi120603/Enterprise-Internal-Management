import { useIconButton } from "./useIconButton";
import { useBreakpoint } from "./useBreakpoint";

/** Returns true when execution section actions should collapse to icon-only buttons. */
export function useExecutionSectionIconButton() {
  const useBaseIconButton = useIconButton();
  const isBelowXl = useBreakpoint("xl");
  const isBelowLg = useBreakpoint("lg");

  return useBaseIconButton || (isBelowXl && !isBelowLg);
}
