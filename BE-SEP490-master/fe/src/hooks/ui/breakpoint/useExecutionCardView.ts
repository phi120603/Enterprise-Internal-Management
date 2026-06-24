import { useBreakpoint } from "./useBreakpoint";

/** Returns true when execution sections should switch from table to card view. */
export function useExecutionCardView() {
  return useBreakpoint("2xl");
}
