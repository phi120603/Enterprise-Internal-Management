import {
  BREAKPOINT_TRIGGERS,
  HEIGHT_BREAKPOINT_TRIGGERS,
} from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";
import { useHeightBreakpoint } from "./useHeightBreakpoint";

/** Returns true when the viewport is below 2xl (width) or short (height), switching the plan list from table to card view. */
export function usePlanListCardView() {
  const isNarrow = useBreakpoint(BREAKPOINT_TRIGGERS.planListCardView);
  const isShort = useHeightBreakpoint(HEIGHT_BREAKPOINT_TRIGGERS.listCardView);
  return isNarrow || isShort;
}
